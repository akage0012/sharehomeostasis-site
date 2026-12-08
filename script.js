document.addEventListener('DOMContentLoaded', () => {
  const thumbs = document.querySelectorAll('.chara-thumb');
  
  // 7人分のキャラクターデータ
  const charaData = [
    {
      name: "ヒロイン",
      standImg: "images/hiroin3.PNG",
      page: "hiroin.html",
      voice: "「みんなが笑って過ごせるなら、私、どんなことでも頑張れるよ。」",
      desc: "柔らかく心優しい大学生。自分のことよりも周囲の平和や他人の幸せを優先し、個性豊かな住人たちの痛みに寄り添いながらハウスのバランスを保とうと奮闘する。"
    },
    {
      name: "セロトニン",
      standImg: "images/serotoninAs.PNG",
      page: "serotonin.html",
      voice: "「今日も穏やかに過ごせているか？ 無理は禁物だ」",
      desc: "精神の安定を司る、穏やかで包容力のある青年。日々の生活リズムを整えることが好きで、主人公のことも優しく気遣ってくれる。"
    },
    {
      name: "コルチゾール",
      standImg: "images/IMG_3892.jpg",
      page: "cortisol.html",
      voice: "「……また無理をしてるのか。お前は少し休むことを覚えたほうがいい」",
      desc: "防衛反応やストレスを司る、少し神経質で警戒心が強い青年。鋭い観察眼を持ち、ハウスの危機を人一倍気にかけている。"
    },
    {
      name: "オキシトシン",
      standImg: "images/IMG_3886.JPG",
      page: "oxytocin.html",
      voice: "「ねえ、もっとこっちに来てよ。温もりを分け合えば、嫌なことも忘れられるから」",
      desc: "愛情や信頼感を司る、人懐っこくスキンシップが多めの青年。誰よりも人との繋がりを大切にし、寂しがり屋な一面を持つ。"
    },
    {
      name: "アドレナリン",
      standImg: "images/IMG_3888.jpg",
      page: "adrenaline.html",
      voice: "「面白い、やってやろうじゃないか！ 燃えてきたぜ！」",
      desc: "興奮や闘争心を司る、エネルギッシュで情熱的な青年。スリルや挑戦を好み、いつも周囲を引っ張っていくムードメーカー。"
    },
    {
      name: "ドーパミン",
      standImg: "images/IMG_3889.jpg",
      page: "dopamine.html",
      voice: "「もっとワクワクする最高のこと、始めようよ！ 絶対に後悔させないからさ」",
      desc: "快楽や報酬系を司る、好奇心旺盛でチャーミングな青年。楽しいことや新しい刺激が大好きで、いつも面白い企みを探している。"
    },
    {
      name: "ノルアドレナリン",
      standImg: "images/IMG_3890.jpg",
      page: "noradrenaline.html",
      voice: "「油断するな、いつ何が起きるかわからない。常に気を引き締めておけ」",
      desc: "緊張や集中を司る、クールでストイックな青年。強い責任感を抱いており、どんな状況でも冷静に状況判断を下す。"
    }
  ];

  // 英語名・役割ラベルを追加
  const extra = [
    ["Heroine", "大学生"], ["Serotonin", "安定"], ["Cortisol", "防衛"],
    ["Oxytocin", "愛情"], ["Adrenaline", "興奮"], ["Dopamine", "報酬"], ["Noradrenaline", "集中"]
  ];
  charaData.forEach((d, i) => { d.en = extra[i][0]; d.role = extra[i][1]; });

  const $ = (id) => document.getElementById(id);
  const stage = $('charaStage');
  const el = {
    img: $('charaStandImg'), name: $('charaName'), en: $('charaNameEn'), role: $('charaRole'),
    voice: $('charaVoice'), desc: $('charaDesc'), watermark: $('charaWatermark'),
    stand: $('charaLinkStand'), btn: $('charaDetailBtn')
  };
  let current = 0;

  function render(index) {
    const d = charaData[index];
    el.img.src = d.standImg;
    el.img.alt = d.name + 'の立ち絵';
    el.name.textContent = d.name;
    el.en.textContent = d.en;
    el.role.textContent = d.role;
    el.watermark.textContent = d.en;
    el.voice.textContent = d.voice;
    el.desc.textContent = d.desc;
    el.stand.href = d.page;
    el.btn.href = d.page;
    thumbs.forEach((t, i) => {
      t.classList.toggle('active', i === index);
      t.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
  }

  function select(index) {
    if (index === current) return;
    current = index;
    stage.classList.add('is-switching');
    setTimeout(() => {
      render(index);
      stage.classList.remove('is-switching');
    }, 220);
  }

  // クリック（タップ）で切り替え。個別ページへは「詳しく見る」/立ち絵から
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      select(Number(thumb.dataset.index));
      thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  });

  // ハンバーガーメニュー（SP）
  const hamburger = $('hamburgerBtn');
  const siteNav = $('siteNav');
  if (hamburger && siteNav) {
    hamburger.addEventListener('click', () => {
      const open = siteNav.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', open);
    });
    siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => siteNav.classList.remove('active')));
  }


  // =========================================================
  // イントロ（ローディング＋ABOUT告知）
  // =========================================================
  const INTRO_DURATION = 10000;
  const intro = document.getElementById('intro');

  if (intro) {
    // 揺れるホルモン分子（セロトニン風の模式図）
    const svg = document.getElementById('introMolecule');
    const NS = 'http://www.w3.org/2000/svg';
    const C = '#e8a9ba', N = '#8aa7d6', O = '#e59a7a';
    const atoms = [
      [100, 50, 9, C], [134.6, 70, 9, C], [134.6, 110, 9, C], [100, 130, 9, C], [65.4, 110, 9, C], [65.4, 70, 9, C],
      [172, 58, 9, C], [190, 90, 12, N, 'N'], [172, 122, 9, C],
      [204, 30, 9, C], [240, 44, 9, C], [264, 18, 12, N, 'NH₂'],
      [30, 128, 12, O, 'OH']
    ];
    const bonds = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,6],[6,7],[7,8],[8,2],[6,9],[9,10],[10,11],[4,12]];
    const bondEls = bonds.map(() => {
      const l = document.createElementNS(NS, 'line');
      l.setAttribute('stroke', '#c99aa6'); l.setAttribute('stroke-width', '3'); l.setAttribute('stroke-linecap', 'round');
      svg.appendChild(l); return l;
    });
    const atomEls = atoms.map(([, , r, col, label]) => {
      const g = document.createElementNS(NS, 'g');
      const circle = document.createElementNS(NS, 'circle');
      circle.setAttribute('r', r); circle.setAttribute('fill', col); circle.setAttribute('stroke', '#fff'); circle.setAttribute('stroke-width', '2');
      g.appendChild(circle);
      if (label) {
        const t = document.createElementNS(NS, 'text');
        t.textContent = label; t.setAttribute('y', -r - 4); t.setAttribute('text-anchor', 'middle');
        t.setAttribute('font-size', '11'); t.setAttribute('fill', '#8a6a72'); t.setAttribute('font-family', 'Cinzel, serif');
        g.appendChild(t);
      }
      svg.appendChild(g); return g;
    });

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf;
    function draw(t) {
      const pos = atoms.map(([x, y], i) => [
        x + Math.sin(t * 0.002 + i * 1.7) * 3.5,
        y + Math.cos(t * 0.0026 + i * 1.1) * 3.5
      ]);
      pos.forEach(([x, y], i) => atomEls[i].setAttribute('transform', `translate(${x} ${y})`));
      bonds.forEach(([a, b], i) => {
        bondEls[i].setAttribute('x1', pos[a][0]); bondEls[i].setAttribute('y1', pos[a][1]);
        bondEls[i].setAttribute('x2', pos[b][0]); bondEls[i].setAttribute('y2', pos[b][1]);
      });
      if (!still) raf = requestAnimationFrame(draw);
    }
    draw(0);
    if (!still) raf = requestAnimationFrame(draw);

    // 10秒後にローディング画面を閉じる
    let closed = false;
    function closeIntro() {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      intro.classList.add('is-leaving');
      document.body.classList.remove('is-intro');
      setTimeout(() => { cancelAnimationFrame(raf); intro.hidden = true; intro.style.display = 'none'; }, 650);
    }
    intro.style.setProperty('--intro-duration', INTRO_DURATION + 'ms');
    const timer = setTimeout(closeIntro, INTRO_DURATION);
  }

  // 左右スライダーボタンのスクロール処理（7人分を横並びスクロール）
  const thumbnailContainer = document.querySelector('.chara-thumbnails');
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');

  if (nextBtn && prevBtn && thumbnailContainer) {
    nextBtn.addEventListener('click', () => {
      const nextIndex = current + 1 < charaData.length ? current + 1 : 0;
      select(nextIndex);
      const nextThumb = thumbs[nextIndex];
      nextThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
    prevBtn.addEventListener('click', () => {
      const prevIndex = current - 1 >= 0 ? current - 1 : charaData.length - 1;
      select(prevIndex);
      const prevThumb = thumbs[prevIndex];
      prevThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  }
});
