/* ========================================
   Aria ノベルゲーム エンジン
   ======================================== */

class NovelEngine {
  constructor() {
    // ゲーム状態
    this.scenarioData = null;
    this.currentScene = null;
    this.currentStep = 0;
    this.dangerCount = 0;
    // Aria用：6つの分岐（BR1-BR6）
    this.choices = { BR1: null, BR2: null, BR3: null, BR4: null, BR5: null, BR6: null };
    this.isAnimating = false;
    this.uiVisible = false;

    // キャラクター状態（Aria単一）
    this.charState = { current: null };

    // 背景グラデーション遷移用カウンタ
    this.bgSceneCount = 0;

    // DOM要素
    this.bgLayer = document.getElementById('bg-layer');
    this.bgLayer2 = document.getElementById('bg-layer2');
    this.charSprite = document.getElementById('char-sprite');
    this.textbox = document.getElementById('textbox');
    this.speakerName = document.getElementById('speaker-name');
    this.textContent = document.getElementById('text-content');
    this.choiceLayer = document.getElementById('choice-layer');
    this.uiOverlay = document.getElementById('ui-overlay');
    this.dayLabel = document.getElementById('day-label');
    this.clickIndicator = document.getElementById('click-indicator');

    // イベントバインド
    this.textbox.addEventListener('click', () => this.advance());
    this.uiOverlay.addEventListener('click', (e) => {
      // リスタートボタン以外のクリックで閉じる
      if (!e.target.classList.contains('result-restart')) {
        this.advance();
      }
    });
    document.getElementById('start-btn').addEventListener('click', () => this.startGame());

    // キーボード操作（ゲーム画面のみ）
    document.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        // タイトル画面ではStartボタンのみ有効
        if (!this.currentScene) return;
        e.preventDefault();
        this.advance();
      }
    });
  }

  // --- 初期化 ---
  init() {
    // scenario.js からグローバル変数として読み込み済み
    if (typeof SCENARIO_DATA !== 'undefined') {
      this.scenarioData = SCENARIO_DATA;
      console.log('Scenario loaded:', Object.keys(this.scenarioData.scenes).length, 'scenes');
      this.preloadAssets();
    } else {
      console.error('SCENARIO_DATA not found. Make sure scenario.js is loaded before engine.js');
    }
  }

  // --- アセットプリロード ---
  preloadAssets() {
    const images = new Set();
    // シナリオ内の全画像パスを収集
    for (const scene of Object.values(this.scenarioData.scenes)) {
      if (!scene.steps) continue;
      for (const step of scene.steps) {
        if (step.bg && step.bg !== 'none') {
          images.add(`assets/backgrounds/${step.bg}.webp`);
        }
        if (step.char && step.char !== 'none') {
          images.add(`assets/characters/${step.char}.webp`);
        }
      }
    }

    // バックグラウンドで先読み
    let loaded = 0;
    for (const src of images) {
      const img = new Image();
      img.onload = () => { loaded++; };
      img.onerror = () => { console.warn('Preload failed:', src); loaded++; };
      img.src = src;
    }
    console.log(`Preloading ${images.size} assets...`);
  }

  // --- ゲーム開始 ---
  startGame() {
    document.getElementById('title-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    this.dangerCount = 0;
    this.choices = { BR1: null, BR2: null, BR3: null, BR4: null, BR5: null, BR6: null };
    this.loadScene('S1');
  }

  // --- シーン読み込み ---
  loadScene(sceneId) {
    const scene = this.scenarioData.scenes[sceneId];
    if (!scene) {
      console.error('Scene not found:', sceneId);
      return;
    }

    this.currentScene = scene;
    this.currentSceneId = sceneId;
    this.currentStep = 0;

    // テキストボックスをクリア
    this.textContent.innerHTML = '';
    this.speakerName.style.display = 'none';
    this.clickIndicator.style.display = 'none';

    // 背景を徐々に暗くする（夕方→夜の演出）
    this.darkenBackground();

    // キャラクターをリセット（preserveChar指定がなければ）
    if (!scene.preserveChar) {
      this.hideAllCharacters();
    }

    // 日付トランジション
    if (scene.dayLabel) {
      this.showDayTransition(scene.dayLabel);
    } else {
      this.processStep();
    }
  }

  // --- 全キャラクター非表示 ---
  hideAllCharacters() {
    this.charSprite.style.display = 'none';
    this.charSprite.classList.remove('inactive');
    this.charState = { current: null };
  }

  // --- 日付トランジション ---
  showDayTransition(label) {
    // トランジション前にキャラを隠す（チラ見え防止）
    this.charSprite.style.display = 'none';

    const container = document.getElementById('game-container');
    const div = document.createElement('div');
    div.className = 'day-transition active';
    div.textContent = label;
    container.appendChild(div);

    setTimeout(() => {
      div.remove();
      this.processStep();
    }, 2000);
  }

  // --- ステップ処理 ---
  processStep() {
    if (!this.currentScene || this.currentStep >= this.currentScene.steps.length) {
      this.endScene();
      return;
    }

    const step = this.currentScene.steps[this.currentStep];

    // 背景変更（テキストもクリア）
    if (step.bg) {
      this.setBackground(step.bg);
      this.textContent.innerHTML = '';
      this.speakerName.style.display = 'none';
      this.clickIndicator.style.display = 'none';
    }

    // 日付ラベル
    if (step.day) {
      this.dayLabel.textContent = step.day;
      this.dayLabel.style.display = 'block';
    }

    // キャラクター変更
    if (step.char !== undefined) {
      this.setCharacter(step.char);
    }

    // UI表示
    if (step.ui) {
      this.showUI(step.ui, step.uiData);
      return; // UIはクリックで閉じてから次へ
    }

    // 選択肢表示
    if (step.choices) {
      this.showChoices(step.choices);
      return; // 選択肢はクリックしてから次へ
    }

    // テキスト表示
    if (step.text) {
      this.showText(step);
    }
  }

  // --- 背景設定（クロスフェード＋徐変対応） ---
  setBackground(bgId) {
    // darkenクラスをリセット
    this.bgLayer.classList.remove('darken-1', 'darken-2', 'darken-3');

    if (bgId === 'none') {
      this.bgLayer.style.backgroundImage = 'none';
      this.bgLayer.style.background = '#1a1a2e';
      this.bgLayer2.style.opacity = '0';
      return;
    }

    // 夕方→夜のクロスフェード処理
    if (bgId === 'bg_meeting_night' && this.currentBg === 'bg_meeting_sunset') {
      // layer2に夜画像をセットしてフェードイン
      this.bgLayer2.style.backgroundImage = `url('assets/backgrounds/bg_meeting_night.webp')`;
      this.bgLayer2.style.backgroundSize = 'cover';
      this.bgLayer2.style.backgroundPosition = 'center';
      requestAnimationFrame(() => {
        this.bgLayer2.style.opacity = '1';
      });
      this.currentBg = bgId;
      this.bgSceneCount = 0;
      return;
    }

    // 通常の背景セット
    this.bgLayer2.style.opacity = '0';
    this.bgLayer.style.background = 'none';
    this.bgLayer.style.backgroundImage = `url('assets/backgrounds/${bgId}.webp')`;
    this.bgLayer.style.backgroundSize = 'cover';
    this.bgLayer.style.backgroundPosition = 'center';
    this.currentBg = bgId;
    this.bgSceneCount = 0;
  }

  // --- 背景を徐々に暗くする（シーン進行ごと） ---
  darkenBackground() {
    if (this.currentBg !== 'bg_meeting_sunset') return;
    this.bgSceneCount++;
    if (this.bgSceneCount >= 6) {
      this.bgLayer.classList.add('darken-3');
    } else if (this.bgSceneCount >= 4) {
      this.bgLayer.classList.add('darken-2');
    } else if (this.bgSceneCount >= 2) {
      this.bgLayer.classList.add('darken-1');
    }
  }

  // --- キャラクター設定（Aria単体中央配置） ---
  setCharacter(charId) {
    // 全非表示
    if (!charId || charId === 'none') {
      this.hideAllCharacters();
      return;
    }

    // Ariaスプライト（aria_* で始まる）
    this.charSprite.onerror = () => {
      console.warn('Character image not found:', charId);
      this.charSprite.style.display = 'none';
    };
    this.charSprite.src = `assets/characters/${charId}.webp`;
    this.charSprite.style.display = 'block';
    this.charSprite.style.opacity = '0';
    requestAnimationFrame(() => {
      this.charSprite.style.opacity = '1';
    });

    // 状態を更新
    this.charState.current = charId;
    this.charSprite.classList.remove('inactive');
  }

  // --- テキスト表示 ---
  showText(step) {
    // テキストタイプに応じたスタイル
    this.textbox.className = '';
    if (step.type === 'thought') {
      this.textbox.className = 'thought';
    }

    // 話者名（春香=水色、Aria=オレンジ）
    if (step.speaker) {
      this.speakerName.textContent = step.speaker;
      this.speakerName.style.display = 'block';
      if (step.speaker === '春香') {
        this.speakerName.classList.add('speaker-haruka');
        this.speakerName.classList.remove('speaker-aria');
      } else {
        this.speakerName.classList.add('speaker-aria');
        this.speakerName.classList.remove('speaker-haruka');
      }
    } else {
      this.speakerName.style.display = 'none';
    }

    // テキスト表示（タイプライター風）
    this.typeText(step.text);
  }

  // --- タイプライターエフェクト ---
  typeText(text) {
    this.isAnimating = true;
    this.textContent.innerHTML = '';
    this.clickIndicator.style.display = 'none';
    this.fullText = text;
    // \n を <br> に変換した完成版HTML
    this.fullTextHtml = text.replace(/\n/g, '<br>');

    let i = 0;
    let displayed = '';
    const speed = 30; // ミリ秒/文字
    this.typeTimer = setInterval(() => {
      if (i < text.length) {
        if (text[i] === '\n') {
          displayed += '<br>';
        } else {
          displayed += text[i];
        }
        this.textContent.innerHTML = displayed;
        i++;
      } else {
        clearInterval(this.typeTimer);
        this.isAnimating = false;
        this.clickIndicator.style.display = 'block';
      }
    }, speed);
  }

  // --- テキスト即時表示 ---
  skipTypewriter() {
    clearInterval(this.typeTimer);
    this.textContent.innerHTML = this.fullTextHtml;
    this.isAnimating = false;
    this.clickIndicator.style.display = 'block';
  }

  // --- クリック進行 ---
  advance() {
    // UI表示中は閉じる（リザルト画面はクリックで閉じない）
    if (this.uiVisible) {
      if (this.uiOverlay.classList.contains('result-mode')) {
        return; // リザルト画面はリスタートボタンのみ
      }
      this.hideUI();
      this.currentStep++;
      this.processStep();
      return;
    }

    // 選択肢表示中は無視
    if (this.choiceLayer.style.display !== 'none') {
      return;
    }

    // タイプライター中は即時表示
    if (this.isAnimating) {
      this.skipTypewriter();
      return;
    }

    // 次のステップへ
    this.currentStep++;
    this.processStep();
  }

  // --- UI表示 ---
  showUI(type, data) {
    this.uiVisible = true;
    this.uiOverlay.innerHTML = '';
    this.uiOverlay.style.display = 'flex';
    this.uiOverlay.className = 'active';

    // リザルト画面ではテキストボックスを隠す
    if (type === 'result') {
      this.textbox.style.display = 'none';
      this.uiOverlay.classList.add('result-mode');
      // キャラスプライトも隠す（リザルト背景に統合されているため）
      this.charSprite.style.display = 'none';
    }

    let html = '';

    switch (type) {
      case 'result':
        html = this.buildResultUI(data);
        break;
    }

    this.uiOverlay.innerHTML = html;

    // リザルト画面のリスタートボタン
    const restartBtn = this.uiOverlay.querySelector('.result-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.restart();
      });
    }
  }

  // --- UI非表示 ---
  hideUI() {
    this.uiOverlay.style.display = 'none';
    this.uiOverlay.className = '';
    this.uiOverlay.innerHTML = '';
    this.uiVisible = false;
  }

  // --- リザルトUI構築（簡略版：END名＋メッセージのみ） ---
  buildResultUI(data) {
    const title = data.title.replace(/\n/g, '<br>');
    const message = data.message.replace(/\n/g, '<br>');
    return `<div class="ui-result ${data.grade}">
      <div class="result-title">${title}</div>
      <div class="result-message">${message}</div>
      <button class="result-restart">もう一度プレイ</button>
    </div>`;
  }

  // --- 選択肢表示 ---
  showChoices(choices) {
    this.choiceLayer.innerHTML = '';
    this.choiceLayer.style.display = 'flex';
    this.textbox.style.display = 'none';

    choices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      const label = document.createElement('div');
      label.className = 'choice-label';
      label.textContent = String.fromCharCode(65 + i); // A, B, C, D, E, F
      btn.appendChild(label);
      const text = document.createElement('div');
      text.textContent = choice.text;
      btn.appendChild(text);

      btn.addEventListener('click', () => {
        this.selectChoice(choice);
      });

      this.choiceLayer.appendChild(btn);
    });
  }

  // --- 選択肢決定 ---
  selectChoice(choice) {
    this.choiceLayer.style.display = 'none';
    this.textbox.style.display = 'flex';

    // 危険選択カウント
    if (choice.danger) {
      this.dangerCount++;
    }

    // 選択記録
    if (choice.branchId) {
      this.choices[choice.branchId] = choice.danger ? 'A' : (choice.value || 'B');
    }

    // 次のシーンへ
    if (choice.next) {
      this.loadScene(choice.next);
    }
  }

  // --- シーン終了 ---
  endScene() {
    const scene = this.currentScene;

    // 動的ルート判定
    if (scene.nextRoute) {
      const nextSceneId = this.resolveRoute(scene.nextRoute);
      if (nextSceneId) {
        this.loadScene(nextSceneId);
        return;
      }
    }

    // 通常の次シーンへ
    if (scene.next) {
      this.loadScene(scene.next);
    }
  }

  // --- ルート判定 ---
  resolveRoute(routeConfig) {
    if (routeConfig.type === 'danger_count') {
      if (this.dangerCount <= 1) return routeConfig.good;
      if (this.dangerCount <= 3) return routeConfig.normal;
      return routeConfig.bad;
    }
    if (routeConfig.type === 'danger_count_ab') {
      // S9A用：good選択肢がない場合
      if (this.dangerCount <= 3) return routeConfig.normal;
      return routeConfig.bad;
    }
    return null;
  }

  // --- リスタート ---
  restart() {
    // タイマー・アニメーション状態をクリア
    clearInterval(this.typeTimer);
    this.isAnimating = false;
    this.currentScene = null;

    this.hideUI();
    this.hideAllCharacters();
    this.dayLabel.style.display = 'none';
    this.textbox.style.display = 'flex';
    this.bgLayer.style.backgroundImage = 'none';
    this.bgLayer.style.background = '#1a1a2e';
    this.bgLayer.classList.remove('darken-1', 'darken-2', 'darken-3');
    this.bgLayer2.style.opacity = '0';
    this.bgSceneCount = 0;
    this.currentBg = null;
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('title-screen').style.display = 'flex';
  }
}

// --- レスポンシブスケーリング ---
function fitToScreen() {
  const container = document.getElementById('game-container');
  const BASE_W = 1280;
  const BASE_H = 720;
  const scaleX = window.innerWidth / BASE_W;
  const scaleY = window.innerHeight / BASE_H;
  const scale = Math.min(scaleX, scaleY, 1);

  if (scale < 1) {
    // スマホ・小画面：fixed配置でビューポート中央にscale
    container.style.position = 'fixed';
    container.style.left = '50%';
    container.style.top = '50%';
    container.style.transform = `translate(-50%, -50%) scale(${scale})`;
  } else {
    // PC：通常配置（bodyのflexで中央寄せ）
    container.style.position = '';
    container.style.left = '';
    container.style.top = '';
    container.style.transform = '';
  }
}
window.addEventListener('resize', fitToScreen);
window.addEventListener('orientationchange', () => {
  setTimeout(fitToScreen, 100);
});
fitToScreen();

// --- 起動 ---
const engine = new NovelEngine();
engine.init();
