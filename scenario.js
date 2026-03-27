const SCENARIO_DATA = {
  scenes: {
    S1: {
      next: null,
      steps: [
        { bg: "bg_meeting_sunset" },
        { type: "narration", text: "役員会議が終わった。\n商品企画課の課長、藤崎春香は\nホワイトボードを見つめたまま、\n椅子から立ち上がれなかった。" },
        { type: "narration", text: "来期の売上計画。\n部下と何度も練り直した資料を、\n二時間かけて説明した。" },
        { type: "narration", text: "役員の反応は、沈黙。\nそして最後に一言——\n「その数字じゃ足りない。作り直して」" },
        { type: "thought", text: "（……また、やり直し。\nじゃあ、どうすればいいんですか——。\nそんな言葉、言えるはずもない）" },
        { type: "narration", text: "窓の外が、\nオレンジ色に染まり始めている。" },
        {
          choices: [
            { text: "……わかってる。また頑張ればいい", branchId: "BR1", danger: true, next: "S1A" },
            { text: "……もう、わからない", branchId: "BR1", danger: false, next: "S1B" }
          ]
        }
      ]
    },

    S1A: {
      next: "S2",
      steps: [
        { type: "thought", text: "（……わかってる。\nまた頑張ればいい。\n今までだって、そうやってきた）" },
        { type: "thought", text: "（計画を作り直す。\n部下にもう一度声をかける。\n数字を上乗せする方法を考える。\n——できる。やるしかないんだから）" },
        { type: "narration", text: "春香は資料をまとめ始めた。\n手が、少しだけ震えていた。" }
      ]
    },

    S1B: {
      next: "S2",
      steps: [
        { type: "thought", text: "（……もう、わからない）" }
      ]
    },

    S2: {
      next: null,
      steps: [
        { char: "none" },
        { type: "narration", text: "——窓際に、誰かが立っていた。" },
        { char: "aria_gentle" },
        { type: "narration", text: "赤い髪。黒縁のメガネ。\n「asobiari」と書かれた白いパーカー。" },
        { char: "aria_tilt" },
        { type: "dialogue", speaker: "Aria", text: "ねえ、このメガネをかけて、\n私と一緒に旅に出ようよ" },
        { type: "narration", text: "手には、黒縁のメガネ。\n彼女がかけているものと、同じデザイン。" },
        {
          choices: [
            { text: "（無視して資料を片付けようとする）", branchId: "BR2", danger: true, next: "S2A" },
            { text: "……誰？", branchId: "BR2", danger: false, next: "S2B" }
          ]
        }
      ]
    },

    S2A: {
      next: "S3",
      steps: [
        { char: "aria_tilt" },
        { type: "narration", text: "私は返事をせず、\n散らばった資料を片付け始めた。" },
        { type: "dialogue", speaker: "Aria", text: "……" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "忙しい？" },
        { type: "narration", text: "私はうなずいた。\n目を合わせないまま。" },
        { type: "dialogue", speaker: "Aria", text: "そっか" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaはそれ以上何も言わなかった。\nただ、くるりと背を向けて、\n窓の方を見ていた。" }
      ]
    },

    S2B: {
      next: "S3",
      steps: [
        { char: "aria_tilt" },
        { type: "dialogue", speaker: "春香", text: "……誰？" },
        { type: "dialogue", speaker: "Aria", text: "Aria。アソビゴコロナビゲーター" },
        { type: "dialogue", speaker: "春香", text: "いや、そうじゃなくて。\nなんで会議室に？" },
        { type: "dialogue", speaker: "Aria", text: "それより、かけてみない？" },
        { type: "dialogue", speaker: "春香", text: "何？そのメガネ" },
        { type: "dialogue", speaker: "Aria", text: "かけると、\n世界が変わって見えるの" },
        { type: "dialogue", speaker: "春香", text: "……怪しいんだけど" },
        { type: "dialogue", speaker: "Aria", text: "かもね" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "でも、面白いよ" }
      ]
    },

    S3: {
      next: null,
      steps: [
        { char: "aria_normal" },
        { type: "dialogue", speaker: "春香", text: "ごめん、\n今それどころじゃないの" },
        { type: "dialogue", speaker: "Aria", text: "知ってる" },
        { type: "dialogue", speaker: "春香", text: "じゃあ——" },
        { type: "dialogue", speaker: "Aria", text: "数字が足りない。計画が甘い。\n何度やり直しても、\n同じことの繰り返し" },
        { type: "dialogue", speaker: "春香", text: "……なんで知ってるの" },
        { type: "dialogue", speaker: "Aria", text: "顔に書いてあるよ" },
        { type: "narration", text: "Ariaはくるりと背を向けた。" },
        { char: "aria_sitting" },
        { type: "dialogue", speaker: "Aria", text: "ねえ、罰ゲームとか\n思ってない？" },
        { type: "dialogue", speaker: "春香", text: "……は？" },
        { type: "dialogue", speaker: "Aria", text: "あれ？違った？" },
        { type: "dialogue", speaker: "春香", text: "……違う。仕事だし" },
        { type: "dialogue", speaker: "Aria", text: "ふーん" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaは窓の方を見ている。" },
        { type: "dialogue", speaker: "春香", text: "……何？" },
        { type: "dialogue", speaker: "Aria", text: "じゃあ、毎日、楽しい？" },
        {
          choices: [
            { text: "……楽しいとか関係ない。仕事だし", branchId: "BR3", danger: true, next: "S3A" },
            { text: "……楽しくは、ない", branchId: "BR3", danger: false, next: "S3B" }
          ]
        }
      ]
    },

    S3A: {
      next: "S4",
      steps: [
        { type: "dialogue", speaker: "春香", text: "……楽しいとか関係ない。\n仕事だし" },
        { type: "dialogue", speaker: "Aria", text: "ふーん" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "そっか" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaは窓の外を見た。\n沈黙が、少し長く感じた。" },
        { type: "thought", text: "（……別に。慣れてるし。\nいちいち傷ついてたら、\nやっていけない）" },
        { type: "thought", text: "（……本当に？）" },
        { type: "narration", text: "Ariaは何も言わなかった。\nただ、窓の灯りを見つめていた。" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "じゃ、メガネかけてみよ" },
        { type: "dialogue", speaker: "春香", text: "……は？" },
        { type: "dialogue", speaker: "Aria", text: "面白いよ" }
      ]
    },

    S3B: {
      next: "S4",
      steps: [
        { type: "dialogue", speaker: "春香", text: "……楽しくは、ない" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaは窓の外を見ている。\n夕日が沈みかけている。" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "ね、旅に出よ" },
        { type: "dialogue", speaker: "春香", text: "……だから" },
        { type: "dialogue", speaker: "Aria", text: "毎日が楽しくて仕方なくなる、\n冒険の旅" },
        { type: "dialogue", speaker: "春香", text: "何言ってるの……" }
      ]
    },

    S4: {
      next: "S5",
      steps: [
        { char: "aria_tilt" },
        { type: "dialogue", speaker: "Aria", text: "このメガネをかけるとね" },
        { type: "dialogue", speaker: "Aria", text: "世界が、キラキラし始めるの。\n心臓がドキドキして、\n胸がワクワクして、\n体がウズウズして、ゾクゾクして、\nソワソワして、ニヤニヤしちゃって——" },
        { type: "dialogue", speaker: "春香", text: "ちょ、ちょっと待って" },
        { char: "aria_sparkle" },
        { type: "dialogue", speaker: "Aria", text: "同じ景色なのに、ピカピカ光って、\nフワフワと浮いて、\nグングン引き寄せられて、\nもう止まらなくて——" },
        { type: "dialogue", speaker: "春香", text: "待って待って" },
        { type: "dialogue", speaker: "Aria", text: "ネエネエって誰かに話したくなって、\nワッーって走り出したくなって、\nキャーって叫びたくなって——" },
        { type: "dialogue", speaker: "春香", text: "だから待ってって！" },
        { char: "aria_smile" },
        { type: "narration", text: "Ariaはけらけら笑った。" },
        { type: "dialogue", speaker: "Aria", text: "面白そうでしょ？" },
        { type: "dialogue", speaker: "春香", text: "意味がわからない" },
        { type: "dialogue", speaker: "Aria", text: "じゃ、かけてみよ" },
        { type: "dialogue", speaker: "春香", text: "ちょっと——" },
        { type: "narration", text: "気づいたら、\nAriaが私の顔にメガネをかけていた。" },
        { type: "dialogue", speaker: "春香", text: "……何してるの⁈" },
        { type: "dialogue", speaker: "Aria", text: "いいから、見てみて" }
      ]
    },

    S5: {
      next: null,
      steps: [
        { char: "none" },
        { type: "narration", text: "思ったより軽い。\nフレームに触れた瞬間、\n少しだけ温かかった。" },
        { type: "narration", text: "同じ会議室。同じ夕日。\n同じ机と椅子。" },
        { type: "narration", text: "でも——" },
        { type: "narration", text: "目の前のホワイトボード。\n「来期売上見込」「重点施策」「実行計画」。\nさっきと同じ。" },
        {
          choices: [
            { text: "……何も変わってないけど", branchId: "BR4", danger: true, next: "S5A" },
            { text: "……なんか、違う気がする", branchId: "BR4", danger: false, next: "S5B" }
          ]
        }
      ]
    },

    S5A: {
      next: "S5C",
      steps: [
        { type: "dialogue", speaker: "春香", text: "……何も変わってないけど" },
        { char: "aria_sitting" },
        { type: "dialogue", speaker: "Aria", text: "そう？" },
        { type: "dialogue", speaker: "春香", text: "同じ会議室。同じホワイトボード。\n何も変わってない" },
        { type: "dialogue", speaker: "Aria", text: "ふーん" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaは背を向けたまま、\n外を見ている。" },
        { type: "dialogue", speaker: "Aria", text: "じゃあ、さっきの会議の話、\n聞かせてよ" },
        { type: "dialogue", speaker: "春香", text: "……なんで" },
        { type: "dialogue", speaker: "Aria", text: "聞きたいから" }
      ]
    },

    S5B: {
      next: "S5C",
      steps: [
        { type: "dialogue", speaker: "春香", text: "……なんか、違う気がする" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "そうだね" },
        { type: "dialogue", speaker: "Aria", text: "ねえ、さっきの会議、\nどうだった？" }
      ]
    },

    S5C: {
      next: "S6",
      steps: [
        { char: "aria_normal" },
        { type: "dialogue", speaker: "春香", text: "……最悪" },
        { type: "dialogue", speaker: "Aria", text: "ほう" },
        { type: "dialogue", speaker: "春香", text: "二時間かけて説明したのに、\n『その数字じゃ足りない』って。\n作り直せって" },
        { type: "dialogue", speaker: "Aria", text: "うん" },
        { type: "dialogue", speaker: "春香", text: "部下と何度も練り直したのに。\nどうすればいいかも\n教えてくれないのに" },
        { type: "dialogue", speaker: "Aria", text: "うんうん" },
        { type: "dialogue", speaker: "春香", text: "入社十五年。課長になって二年。\n部下八人抱えて、\n上からの無理難題を下に伝えて、\n下からの悲鳴を上に届けて——" },
        { type: "dialogue", speaker: "春香", text: "明日、部下になんて\n説明すればいいかもわからない" },
        { type: "narration", text: "私は椅子に座り込んだ。" },
        { type: "dialogue", speaker: "春香", text: "……もう、わからない" }
      ]
    },

    S6: {
      next: null,
      steps: [
        { char: "aria_sitting" },
        { type: "narration", text: "Ariaは黙って聞いていた。\nしばらく、沈黙。" },
        { type: "dialogue", speaker: "Aria", text: "ねえ" },
        { type: "dialogue", speaker: "Aria", text: "理不尽だよね" },
        { type: "dialogue", speaker: "春香", text: "……え？" },
        { type: "dialogue", speaker: "Aria", text: "だって、数字足りないって\n言うだけで、どうすればいいか\n教えてくれないんでしょ" },
        { type: "dialogue", speaker: "春香", text: "……" },
        { type: "dialogue", speaker: "Aria", text: "部下と頑張って作ったのに、\n一言で終わり" },
        { type: "dialogue", speaker: "春香", text: "……うん" },
        { char: "aria_sitting" },
        { type: "dialogue", speaker: "Aria", text: "理不尽だよ" },
        { type: "narration", text: "Ariaははっきり言った。" },
        { type: "thought", text: "（……涙が出そうになった。\n誰も、そんなこと\n言ってくれなかった）" },
        {
          choices: [
            { text: "……別に。", branchId: "BR6", danger: true, next: "S6A" },
            { text: "……うん。", branchId: "BR6", danger: false, next: "S6B" }
          ]
        }
      ]
    },

    S6A: {
      next: "S7",
      steps: [
        { type: "dialogue", speaker: "春香", text: "……別に。" },
        { type: "dialogue", speaker: "Aria", text: "……" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "そっか" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaは窓の外を見た。\n沈黙が、少し長く感じた。" },
        { type: "thought", text: "（……別に。慣れてるし。\nいちいち傷ついてたら、\nやっていけない）" },
        { type: "thought", text: "（……本当に？）" },
        { type: "narration", text: "Ariaは何も言わなかった。\nただ、窓の灯りを見つめていた。" }
      ]
    },

    S6B: {
      next: "S7",
      steps: [
        { type: "dialogue", speaker: "春香", text: "……うん。" },
        { type: "thought", text: "（声が、震えた）" }
      ]
    },

    S7: {
      next: "S8",
      steps: [
        { char: "aria_gentle" },
        { type: "dialogue", speaker: "Aria", text: "でもね" },
        { type: "narration", text: "Ariaは私を見た。" },
        { type: "dialogue", speaker: "Aria", text: "私、その理不尽を\nどうにかしてあげることは\nできないんだ" },
        { type: "dialogue", speaker: "春香", text: "……え？" },
        { type: "dialogue", speaker: "Aria", text: "だって、\nこれはあなたの物語だから" },
        { type: "dialogue", speaker: "春香", text: "物語……？" },
        { type: "dialogue", speaker: "Aria", text: "うん" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaは窓の外を見た。" },
        { type: "dialogue", speaker: "Aria", text: "あるところに、\n春香さんという\n女性管理職がいました" },
        { type: "dialogue", speaker: "春香", text: "……え、なんで名前——" },
        { type: "dialogue", speaker: "Aria", text: "入社十五年目。\n課長になって二年" },
        { type: "dialogue", speaker: "春香", text: "……" },
        { type: "dialogue", speaker: "Aria", text: "部下は八人。\n毎日、上からの無理難題を下に伝えて、\n下からの悲鳴を上に届ける" },
        { type: "dialogue", speaker: "春香", text: "……ちょっと" },
        { type: "dialogue", speaker: "Aria", text: "ある日、春香さんは\n役員会議で来期計画を説明しました。\n部下と何度も練り直した、大事な計画" },
        { type: "narration", text: "Ariaは私を見た。" },
        { type: "dialogue", speaker: "Aria", text: "でも、役員からの言葉は\n『その数字じゃ足りない。作り直して』" },
        { type: "dialogue", speaker: "春香", text: "……" },
        { type: "dialogue", speaker: "Aria", text: "彼女は会議室に一人残されました。\n動けなくなって、夕焼けを眺めながら、\n考えました" },
        { type: "dialogue", speaker: "Aria", text: "いつまで、\nこれが続くんだろう——" },
        { type: "thought", text: "（Ariaの声と、私の声が重なった）" },
        { type: "dialogue", speaker: "Aria", text: "ね" },
        { char: "aria_gentle" },
        { type: "dialogue", speaker: "Aria", text: "物語でしょ？" },
        { type: "dialogue", speaker: "春香", text: "……これが、私の？" },
        { type: "dialogue", speaker: "Aria", text: "そう。あなたが主人公の" },
        { type: "dialogue", speaker: "春香", text: "でも、主人公って……" },
        { type: "dialogue", speaker: "Aria", text: "主人公はね、\n理不尽な状況から\n物語を始めるの。いつもそう" },
        { type: "narration", text: "Ariaは立ち上がった。" },
        { type: "dialogue", speaker: "Aria", text: "で、そこから\n世界を変える冒険が始まる" }
      ]
    },

    S8: {
      next: "S9",
      steps: [
        { char: "none" },
        { type: "narration", text: "目の前のホワイトボード。\n「来期売上見込」「重点施策」「実行計画」。" },
        { type: "narration", text: "さっきまで、ただの課題だった。" },
        { type: "narration", text: "それが今、\n違う文字で浮かび上がっている。" },
        { type: "narration", text: "「主人公が挑む冒険の地図」" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "ね、見えるでしょ？" },
        { type: "narration", text: "Ariaが隣に立っていた。" },
        { type: "dialogue", speaker: "Aria", text: "ねえ、あなたにはどう見えた？" },
        { char: "aria_lookout" },
        { type: "narration", text: "Ariaは窓の外を見た。\n夕日に染まった街並み——ではなく、\n街の灯りが広がっている。" },
        { type: "narration", text: "でも今の私には、\nその街が少し違って見えていた。" },
        { char: "aria_normal" },
        { type: "dialogue", speaker: "春香", text: "……わからない。\nでも、なんか……" },
        { type: "dialogue", speaker: "Aria", text: "なんか？" },
        { type: "dialogue", speaker: "春香", text: "……違う" },
        { type: "dialogue", speaker: "Aria", text: "でしょ" },
        { char: "aria_gentle" }
      ]
    },

    S9: {
      next: null,
      preserveChar: true,
      steps: [
        { bg: "bg_meeting_night" },
        { type: "narration", text: "会議室は薄暗くなり、\n街の灯りがぽつぽつと\n点き始めている。" },
        { type: "dialogue", speaker: "Aria", text: "私がナビゲートするから、\n安心して" },
        { char: "aria_hand" },
        { type: "narration", text: "Ariaが手を差し出した。" },
        { type: "dialogue", speaker: "Aria", text: "さあ、一緒に旅に出よう" },
        { type: "narration", text: "私はメガネのフレームに触れた。\nまだ少し、温かい。" },
        { type: "dialogue", speaker: "春香", text: "……この物語、\nどこに続くの？" },
        { type: "dialogue", speaker: "Aria", text: "それは、\nあなたにしかわからない" },
        { type: "narration", text: "Ariaは笑った。\nあの、最初の笑顔と同じ。\n怪しくて、でも、面白そうな。" },
        { type: "dialogue", speaker: "Aria", text: "でもね、\n一つだけ約束できる" },
        { type: "dialogue", speaker: "春香", text: "何？" },
        { type: "dialogue", speaker: "Aria", text: "少なくとも、\n今より楽しくなるよ" },
        {
          choices: [
            { text: "……もう少し、考えさせて", branchId: "BR5", danger: true, next: "S9A" },
            { text: "……行く", branchId: "BR5", danger: false, next: "S9_GOOD" }
          ]
        }
      ]
    },

    S9_GOOD: {
      next: "S10G",
      steps: [
        { type: "narration", text: "私は立ち上がった。" },
        { type: "dialogue", speaker: "春香", text: "……行く" },
        { type: "narration", text: "Ariaの手を取った。" },
        { type: "narration", text: "窓の外、街の灯りが広がっている。\n同じ景色。\nでも、もう同じには見えない。" },
        { type: "narration", text: "アソビゴコロのメガネをかけた日。\n私の物語が、始まった。" }
      ]
    },

    S9A: {
      next: null,
      nextRoute: { type: "danger_count_ab", normal: "S9N", bad: "S9B_END" },
      steps: [
        { char: "aria_gentle" },
        { type: "dialogue", speaker: "Aria", text: "うん" },
        { type: "narration", text: "Ariaは手を下ろした。\n怒りも、失望もない。\nただ、柔らかい笑顔だった。" },
        { type: "dialogue", speaker: "Aria", text: "いつでもいいよ" },
        { type: "thought", text: "（……行きたかった。\nでも、まだ——）" }
      ]
    },

    S9N: {
      next: "S10N",
      steps: [
        { char: "aria_hand" },
        { type: "dialogue", speaker: "Aria", text: "さあ、一緒に旅に出よう" },
        { type: "thought", text: "（……行きたい。でも、まだ——）" },
        { type: "dialogue", speaker: "春香", text: "……もう少し、\nここにいていい？" },
        { char: "aria_gentle" },
        { type: "dialogue", speaker: "Aria", text: "うん。メガネ、置いとくね" },
        { type: "narration", text: "Ariaはテーブルの上に\nメガネをそっと置いた。" },
        { type: "dialogue", speaker: "Aria", text: "気が向いたら、かけてみて" },
        { type: "narration", text: "振り向いた時には、\nもう誰もいなかった。\nテーブルの上に、\n黒縁のメガネだけが残っていた。" },
        { type: "thought", text: "（……何だったんだろう、あの子）" },
        { type: "narration", text: "でも、目の前のホワイトボードが、\nさっきとは少しだけ\n違って見えた気がした。" }
      ]
    },

    S10N: {
      next: null,
      steps: [
        { bg: "bg_result_normal" },
        { char: "none" },
        { type: "narration", text: "— fin —" },
        {
          ui: "result",
          uiData: {
            grade: "normal",
            title: "NORMAL END\n「小さな、気づき」",
            items: [],
            message: "旅には出なかった。\nでも、\nメガネはここにある。"
          }
        }
      ]
    },

    S9B_END: {
      next: "S10B",
      steps: [
        { char: "aria_normal" },
        { type: "dialogue", speaker: "Aria", text: "さあ、一緒に旅に出よう" },
        { type: "dialogue", speaker: "春香", text: "……ごめん。\n私には、よくわからなかった" },
        { char: "aria_gentle" },
        { type: "dialogue", speaker: "Aria", text: "そっか" },
        { type: "narration", text: "Ariaはメガネを受け取った。\n少し寂しそうに——いや、\nいつもと同じ笑顔だった。" },
        { type: "dialogue", speaker: "Aria", text: "またね" },
        { type: "narration", text: "気づいた時には、\n誰もいなかった。\n会議室には私だけ。" },
        { type: "narration", text: "窓の外、街の灯りが広がっている。\nさっきと同じ景色。" },
        { type: "thought", text: "（……明日も、また同じ会議か）" },
        { type: "narration", text: "春香は資料をまとめ、\n会議室を出た。いつものように。" }
      ]
    },

    S10B: {
      next: null,
      steps: [
        { bg: "bg_result_bad" },
        { char: "none" },
        { type: "narration", text: "— fin —" },
        {
          ui: "result",
          uiData: {
            grade: "bad",
            title: "BAD END\n「また、明日も同じ会議」",
            items: [],
            message: "同じ景色は、\n同じままだった。\n——でも、\nそれは本当にそうだろうか？"
          }
        }
      ]
    },

    S10G: {
      next: null,
      steps: [
        { bg: "bg_result_good" },
        { char: "none" },
        { type: "narration", text: "— to be continued —" },
        {
          ui: "result",
          uiData: {
            grade: "good",
            title: "GOOD END\n「物語が、始まった」",
            items: [],
            message: "同じ景色でも、\n見方を変えると違って見える。\nそれだけのことだよ"
          }
        }
      ]
    }
  }
};
