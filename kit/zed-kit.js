/*!
 * ZED KIT — переиспользуемые фишки для сайтов ZED.
 * Подключать ПОСЛЕ библиотек из /vendor (gsap, ScrollTrigger, Lenis, THREE, OGL, Motion, lottie, confetti).
 * Каждая функция проверяет, что нужная библиотека подключена, и молча пропускает себя, если её нет.
 *
 *   ZED.smooth()                    — плавный скролл Lenis + синхронизация со ScrollTrigger
 *   ZED.reveal(selector)            — заголовки появляются по буквам (SplitText)
 *   ZED.scramble(el, text)          — «хакерский» перебор букв (ScrambleText)
 *   ZED.neon(renderer, scene, cam)  — неоновое свечение (bloom) для Three.js
 *   ZED.loadGLB(url)                — загрузка .glb (Draco/Meshopt уже настроены)
 *   ZED.exploded({...})             — разборка предмета на детали с подписями при прокрутке
 *   ZED.liquidGlass(canvas, {...})  — шейдерное «жидкое стекло» (OGL)
 *   ZED.flipFilter(grid, buttons)   — фильтр карточек с плавной перестановкой (Flip)
 *   ZED.flyToCart(fromEl, cartEl)   — товар «летит» в корзину (Motion)
 *   ZED.springHover(selector)       — пружинящие кнопки (Motion)
 *   ZED.success(container)          — анимация галочки «заказ принят» (Lottie) + конфетти
 *   ZED.whenVisible(el, on, off)    — запуск/пауза 3D-сцены, когда блок на экране
 */
(function (global) {
  'use strict';
  const ZED = {};
  const has = (n) => typeof global[n] !== 'undefined';
  const reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ZED.reducedMotion = reduce;

  /* ---------- регистрация плагинов GSAP (что подключено, то и регистрируем) ---------- */
  if (has('gsap')) {
    ['ScrollTrigger', 'SplitText', 'Flip', 'ScrambleTextPlugin', 'DrawSVGPlugin', 'MorphSVGPlugin',
     'Draggable', 'InertiaPlugin', 'CustomEase', 'MotionPathPlugin', 'Observer', 'ScrollToPlugin', 'TextPlugin']
      .forEach((p) => { if (has(p)) gsap.registerPlugin(global[p]); });
  }

  /* ---------- 1. Плавный скролл ---------- */
  ZED.smooth = function (opts = {}) {
    if (!has('Lenis') || reduce) return null;
    const lenis = new Lenis(Object.assign({ autoRaf: false, lerp: 0.1, wheelMultiplier: 1 }, opts));
    if (has('gsap')) {
      if (has('ScrollTrigger')) lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    // якорные ссылки <a href="#id"> едут плавно
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); ZED.goTo ? ZED.goTo(t) : lenis.scrollTo(t, { offset: -20 }); }
    });
    ZED.lenis = lenis;
    return lenis;
  };

  /* ---------- 2. Появление текста по буквам ---------- */
  ZED.reveal = function (selector, opts = {}) {
    if (!has('SplitText')) return;
    document.querySelectorAll(selector).forEach((el) => {
      SplitText.create(el, {
        type: 'words,chars', mask: 'words', autoSplit: true,
        onSplit(self) {
          return gsap.from(self.chars, Object.assign({
            yPercent: 110, rotate: 6, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.018,
            scrollTrigger: opts.immediate ? undefined : { trigger: el, start: 'top 85%', once: true }
          }, opts.tween || {}));
        }
      });
    });
  };

  ZED.scramble = function (el, text, opts = {}) {
    if (!has('ScrambleTextPlugin')) { el.textContent = text; return; }
    return gsap.to(el, Object.assign({ duration: 1.4, scrambleText: { text, chars: 'ZED01<>/\\#█▓▒░', speed: 0.5, revealDelay: 0.2 } }, opts));
  };

  /* ---------- 3. Неон (bloom) для Three.js ---------- */
  // Светятся материалы, у которых цвет/emissive ярче 1 (toneMapped:false) — остальное не «мылится».
  ZED.neon = function (renderer, scene, camera, o = {}) {
    const T = global.THREE;
    const size = renderer.getSize(new T.Vector2());
    const composer = new T.EffectComposer(renderer);
    composer.addPass(new T.RenderPass(scene, camera));
    const bloom = new T.UnrealBloomPass(new T.Vector2(size.x, size.y), o.strength ?? 0.8, o.radius ?? 0.15, o.threshold ?? 0.9);
    composer.addPass(bloom);
    composer.addPass(new T.OutputPass());
    return {
      composer, bloom,
      render: (dt) => composer.render(dt),
      setSize: (w, h) => { composer.setSize(w, h); bloom.resolution.set(w, h); }
    };
  };

  // Неоновый материал: яркий цвет без тонмаппинга, чтобы bloom его подхватил.
  ZED.neonMaterial = function (hex, power = 3) {
    const T = global.THREE;
    const c = new T.Color(hex).multiplyScalar(power);
    return new T.MeshBasicMaterial({ color: c, toneMapped: false });
  };

  /* ---------- 3б. Загрузчик .glb со сжатием Draco и Meshopt (пути уже настроены) ---------- */
  // const gltf = await ZED.loadGLB('models/chair.glb'); scene.add(gltf.scene);
  const kitSrc = (document.currentScript && document.currentScript.src) || location.href;
  ZED.vendorPath = new URL('../vendor/', kitSrc).href;
  ZED.gltfLoader = function () {
    const T = global.THREE;
    const loader = new T.GLTFLoader();
    const draco = new T.DRACOLoader();
    draco.setDecoderPath(ZED.vendorPath + 'three/draco/');
    loader.setDRACOLoader(draco);
    loader.setMeshoptDecoder(T.MeshoptDecoder);
    return loader;
  };
  ZED.loadGLB = (url) => ZED.gltfLoader().loadAsync(url);

  /* ---------- 4. Пауза 3D, когда блок не на экране ---------- */
  ZED.whenVisible = function (el, onShow, onHide) {
    const io = new IntersectionObserver((ents) => ents.forEach((e) => (e.isIntersecting ? onShow() : onHide && onHide())), { rootMargin: '100px' });
    io.observe(el);
    return io;
  };

  /* ---------- 5. Разборка предмета на детали ---------- */
  /*
   ZED.exploded({
     section: '#explode',            // высокая секция (например 500vh), внутри sticky-блок
     canvas: '#explodeCanvas',
     labels: '#explodeLabels',       // пустой div поверх canvas — сюда встанут подписи
     build: (THREE) => ({ group, parts:[{ obj, to:[x,y,z], rot:[x,y,z], name, desc, anchor:[x,y,z] }] }),
     camFrom: [x,y,z], camTo: [x,y,z], target: [x,y,z],
     neon: { strength, radius, threshold },   // необязательно
     onStep: (index, part) => {}              // какая деталь сейчас «главная»
   })
  */
  ZED.exploded = function (cfg) {
    const T = global.THREE;
    const section = typeof cfg.section === 'string' ? document.querySelector(cfg.section) : cfg.section;
    const canvas = typeof cfg.canvas === 'string' ? document.querySelector(cfg.canvas) : cfg.canvas;
    const labelHost = typeof cfg.labels === 'string' ? document.querySelector(cfg.labels) : cfg.labels;

    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(global.devicePixelRatio, 1.75));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.outputColorSpace = T.SRGBColorSpace;
    const scene = new T.Scene();
    const pmrem = new T.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new T.RoomEnvironment(), 0.04).texture;
    const camera = new T.PerspectiveCamera(cfg.fov || 32, 1, 0.1, 200);
    const target = new T.Vector3(...(cfg.target || [0, 0, 0]));
    const camFrom = new T.Vector3(...(cfg.camFrom || [6, 2, 8]));
    const camTo = new T.Vector3(...(cfg.camTo || [3, 3, 13]));

    const { group, parts } = cfg.build(T, scene);
    scene.add(group);
    parts.forEach((p, i) => {
      p.base = p.obj.position.clone();
      p.baseRot = p.obj.rotation.clone();
      p.toV = new T.Vector3(...(p.to || [0, 0, 0]));
      p.rotV = new T.Vector3(...(p.rot || [0, 0, 0]));
      p.anchorV = new T.Vector3(...(p.anchor || [0, 0, 0]));
      p.k = 0;
      const el = document.createElement('div');
      el.className = 'zk-label';
      el.innerHTML = `<i class="zk-dot"></i><div class="zk-card"><small>${String(i + 1).padStart(2, '0')}</small><b>${p.name}</b><span>${p.desc || ''}</span></div>`;
      labelHost.appendChild(el);
      p.el = el;
    });

    const fx = cfg.neon ? ZED.neon(renderer, scene, camera, cfg.neon) : null;
    let W = 0, H = 0;
    function resize() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      // сдвиг модели вправо на широких экранах (место под текст слева)
      if (cfg.shiftX && W > 900) camera.setViewOffset(W, H, -W * cfg.shiftX, 0, W, H); else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      if (fx) fx.setSize(W, H);
    }
    resize();
    global.addEventListener('resize', resize);

    let progress = 0, shown = 0, step = -1;
    const n = parts.length;
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const v = new T.Vector3();

    function update() {
      shown += (progress - shown) * 0.12;
      // каждая деталь «отъезжает» в своём отрезке прокрутки
      const span = 0.78 / n;
      let active = -1;
      parts.forEach((p, i) => {
        const a = 0.06 + i * span;
        const k = ease(Math.min(1, Math.max(0, (shown - a) / (span * 1.6))));
        p.k = k;
        p.obj.position.copy(p.base).addScaledVector(p.toV, k);
        p.obj.rotation.set(p.baseRot.x + p.rotV.x * k, p.baseRot.y + p.rotV.y * k, p.baseRot.z + p.rotV.z * k);
        if (k > 0.5) active = i;
      });
      if (active !== step) { step = active; cfg.onStep && cfg.onStep(step, parts[step]); }
      const c = ease(Math.min(1, shown / 0.9));
      camera.position.lerpVectors(camFrom, camTo, c);
      camera.position.x += Math.sin(shown * Math.PI) * (cfg.orbit ?? 1.2);
      camera.lookAt(target);
      group.rotation.y = (cfg.spin ?? 0.35) * Math.sin(shown * Math.PI * 1.2);

      // подписи: проецируем точку детали на экран
      group.updateMatrixWorld();
      parts.forEach((p, i) => {
        p.el.classList.toggle('is-active', i === step);
        v.copy(p.anchorV).applyMatrix4(p.obj.matrixWorld).project(camera);
        const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
        const vis = Math.max(0, Math.min(1, (p.k - 0.55) / 0.3));
        p.el.style.transform = `translate3d(${x}px,${y}px,0)`;
        p.el.style.opacity = vis;
        p.el.classList.toggle('is-left', x > W * 0.62);
      });
      cfg.onFrame && cfg.onFrame(performance.now() / 1000, shown);
      fx ? fx.render() : renderer.render(scene, camera);
    }

    let running = false, raf = 0;
    const loop = () => { update(); raf = requestAnimationFrame(loop); };
    ZED.whenVisible(section, () => { if (!running) { running = true; loop(); } }, () => { running = false; cancelAnimationFrame(raf); });

    if (has('ScrollTrigger')) {
      ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: (s) => { progress = s.progress; cfg.onProgress && cfg.onProgress(s.progress); } });
    }
    return { renderer, scene, camera, parts, fx, setProgress: (p) => { progress = shown = p; update(); } };
  };

  /* ---------- 6. Жидкое стекло (шейдер на OGL) ---------- */
  /*
   Рисует фон (cfg.drawBackground(ctx, w, h) — любой 2D-рисунок) и поверх — стеклянные линзы,
   которые преломляют фон, дают радужную кромку и блик. Две линзы при сближении «сливаются», как капли.
  */
  ZED.liquidGlass = function (canvas, cfg = {}) {
    const { Renderer, Program, Mesh, Triangle, Texture } = global.OGL;
    const dpr = Math.min(global.devicePixelRatio, 2);
    const renderer = new Renderer({ canvas, dpr, alpha: false });
    const gl = renderer.gl;
    const bg = document.createElement('canvas');
    const ctx = bg.getContext('2d');
    const tex = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR, magFilter: gl.LINEAR });

    const frag = /* glsl */`
      precision highp float;
      uniform sampler2D uBg; uniform vec2 uRes; uniform float uTime;
      uniform vec4 uA; uniform vec4 uB; uniform float uR; uniform float uMerge; uniform float uIor;
      varying vec2 vUv;
      float sdBox(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
      float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
      float sdf(vec2 p){
        float a=sdBox(p-uA.xy, uA.zw*.5, min(uR, min(uA.z,uA.w)*.5));
        float b=sdBox(p-uB.xy, uB.zw*.5, min(uB.z,uB.w)*.5);
        return smin(a,b,uMerge);
      }
      vec3 bgAt(vec2 uv){ return texture2D(uBg, clamp(uv, .001, .999)).rgb; }
      void main(){
        vec2 p = vUv*uRes;            // пиксели, (0,0) внизу слева
        p.y = uRes.y - p.y;           // как в CSS: сверху вниз
        float d = sdf(p);
        vec2 uv = vUv;
        vec3 col = bgAt(uv);
        // мягкая тень под стеклом
        float sh = smoothstep(40., -10., sdf(p - vec2(0., 14.)));
        col *= 1. - .28*sh*step(0., d);
        if(d < 0.){
          vec2 e = vec2(1.,0.);
          vec2 n = normalize(vec2(sdf(p+e.xy)-sdf(p-e.xy), sdf(p+e.yx)-sdf(p-e.yx)) + 1e-5);
          float depth = clamp(-d/38., 0., 1.);
          float bend = pow(1.-depth, 3.);                  // у кромки преломление сильнее
          vec2 off = -n * bend * 46. * uIor / uRes;
          off.y = -off.y;
          // размытие + хроматическая аберрация
          vec3 acc = vec3(0.); float tot = 0.;
          for(int i=0;i<9;i++){
            float fi=float(i); float ang=fi*2.399; float rad=sqrt(fi/9.)*3.2;
            vec2 j = vec2(cos(ang),sin(ang))*rad/uRes;
            acc.r += bgAt(uv + off*1.08 + j).r;
            acc.g += bgAt(uv + off      + j).g;
            acc.b += bgAt(uv + off*0.92 + j).b;
            tot += 1.;
          }
          vec3 g = acc/tot;
          g = mix(g, g*1.08 + .04, .6);                    // стекло чуть светлее
          // блик по кромке со стороны «света»
          float rim = smoothstep(-6., 0., d) ;
          float light = pow(max(dot(n, normalize(vec2(-.7,-.7))), 0.), 2.);
          float light2 = pow(max(dot(n, normalize(vec2(.7,.7))), 0.), 3.)*.5;
          g += (light+light2) * rim * .85;
          g += smoothstep(-2.5, 0., d)*.18;
          col = g;
        }
        // тонкая светлая обводка
        col += smoothstep(1.5, 0., abs(d)) * .25;
        gl_FragColor = vec4(col, 1.);
      }`;
    const vert = /* glsl */`attribute vec2 position; attribute vec2 uv; varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,0.,1.); }`;
    const program = new Program(gl, {
      vertex: vert, fragment: frag,
      uniforms: {
        uBg: { value: tex }, uRes: { value: [1, 1] }, uTime: { value: 0 },
        uA: { value: [200, 200, 320, 200] }, uB: { value: [400, 400, 300, 84] },
        uR: { value: cfg.radius ?? 56 }, uMerge: { value: cfg.merge ?? 60 }, uIor: { value: cfg.strength ?? 1 }
      }
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    let W = 1, H = 1;
    const lensA = { x: 0, y: 0, tx: 0, ty: 0, w: cfg.lensW ?? 340, h: cfg.lensH ?? 220 };
    const lensB = { x: 0, y: 0, w: cfg.barW ?? 380, h: cfg.barH ?? 84 };
    function resize() {
      W = canvas.parentElement.clientWidth; H = canvas.parentElement.clientHeight;
      renderer.setSize(W, H);
      bg.width = Math.round(W * dpr); bg.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      (cfg.drawBackground || defaultBg)(ctx, W, H);
      tex.image = bg; tex.needsUpdate = true;
      program.uniforms.uRes.value = [W, H];
      const s = Math.min(1, W / 900);
      lensA.w = (cfg.lensW ?? 340) * Math.max(.62, s); lensA.h = (cfg.lensH ?? 220) * Math.max(.62, s);
      lensB.w = Math.min(W - 40, cfg.barW ?? 380); lensB.x = W / 2; lensB.y = H - (cfg.barBottom ?? 90);
      if (!lensA.tx) { lensA.tx = lensA.x = W * 0.68; lensA.ty = lensA.y = H * 0.42; }
    }
    function defaultBg(c, w, h) { c.fillStyle = '#111'; c.fillRect(0, 0, w, h); }
    resize();
    global.addEventListener('resize', resize);
    // перерисовать фон (например, после загрузки шрифтов)
    const redraw = () => { (cfg.drawBackground || defaultBg)(ctx, W, H); tex.image = bg; tex.needsUpdate = true; };

    const host = canvas.parentElement;
    host.addEventListener('pointermove', (e) => {
      const r = host.getBoundingClientRect();
      lensA.tx = e.clientX - r.left; lensA.ty = e.clientY - r.top;
    });

    let running = false, raf = 0, t0 = performance.now(), autoT = 0, lastMove = 0;
    host.addEventListener('pointermove', () => { lastMove = performance.now(); });
    function frame(now) {
      const t = (now - t0) / 1000;
      if (now - lastMove > 2500) {           // сам гуляет, если мышь не двигается (и на телефоне)
        autoT += 0.008;
        lensA.tx = W * (0.5 + 0.3 * Math.sin(autoT * 1.3));
        lensA.ty = H * (0.5 + 0.22 * Math.sin(autoT * 2.1)) + (H - 90 - H * 0.5) * Math.max(0, Math.sin(autoT * 0.7)) * 0.6;
      }
      lensA.x += (lensA.tx - lensA.x) * 0.12;
      lensA.y += (lensA.ty - lensA.y) * 0.12;
      program.uniforms.uTime.value = t;
      program.uniforms.uA.value = [lensA.x, lensA.y, lensA.w, lensA.h];
      program.uniforms.uB.value = [lensB.x, lensB.y, lensB.w, lensB.h];
      renderer.render({ scene: mesh });
      if (running) raf = requestAnimationFrame(frame);
    }
    ZED.whenVisible(host, () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } }, () => { running = false; cancelAnimationFrame(raf); });
    return { redraw, program, lensA, lensB, renderFrame: () => frame(performance.now()) };
  };

  /* ---------- 7. Фильтр карточек (Flip) ---------- */
  ZED.flipFilter = function (grid, buttons, attr = 'cat') {
    const items = () => [...grid.children];
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.toggle('is-on', b === btn));
      const f = btn.dataset.filter;
      const state = Flip.getState(items());
      items().forEach((el) => { el.style.display = f === 'all' || el.dataset[attr] === f ? '' : 'none'; });
      Flip.from(state, {
        duration: 0.7, ease: 'power3.inOut', scale: true, absolute: true, nested: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.4 })
      });
    }));
  };

  /* ---------- 8. Полёт в корзину + пружинки (Motion) ---------- */
  ZED.flyToCart = function (fromEl, cartEl, onDone) {
    if (!has('Motion')) { onDone && onDone(); return; }
    const a = fromEl.getBoundingClientRect(), b = cartEl.getBoundingClientRect();
    const ghost = fromEl.cloneNode(true);
    Object.assign(ghost.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', margin: 0, zIndex: 9999, pointerEvents: 'none', borderRadius: '18px', overflow: 'hidden' });
    document.body.appendChild(ghost);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    Motion.animate(ghost, { x: [0, dx], y: [0, dy], scale: [1, 0.12], rotate: [0, 18], opacity: [1, 0.7] },
      { duration: 0.85, x: { ease: [0.25, 0.1, 0.25, 1] }, y: { ease: [0.6, -0.45, 0.8, 0.6] } })
      .then(() => {
        ghost.remove();
        Motion.animate(cartEl, { scale: [1, 1.25, 1] }, { duration: 0.45 });
        onDone && onDone();
      });
  };

  ZED.springHover = function (selector) {
    if (!has('Motion') || reduce) return;
    const { animate, hover, press } = Motion;
    document.querySelectorAll(selector).forEach((el) => {
      hover(el, () => { animate(el, { scale: 1.06 }, { type: 'spring', stiffness: 500, damping: 18 }); return () => animate(el, { scale: 1 }, { type: 'spring', stiffness: 400, damping: 20 }); });
      press(el, () => { animate(el, { scale: 0.94 }, { type: 'spring', stiffness: 700, damping: 25 }); return () => animate(el, { scale: 1.06 }, { type: 'spring', stiffness: 500, damping: 18 }); });
    });
  };

  /* ---------- 9. «Заказ принят»: Lottie-галочка + конфетти ---------- */
  ZED.checkLottie = function (hex = [0.2, 1, 0.7]) {
    // Мини-анимация Lottie, собранная вручную: круг рисуется, потом галочка.
    const c = [...hex, 1];
    const trim = (t0, t1) => ({ ty: 'tm', s: { a: 0, k: 0 }, e: { a: 1, k: [{ t: t0, s: [0], i: { x: [0.2], y: [1] }, o: { x: [0.6], y: [0] } }, { t: t1, s: [100] }] }, o: { a: 0, k: 0 }, m: 1 });
    const stroke = (w) => ({ ty: 'st', c: { a: 0, k: c }, o: { a: 0, k: 100 }, w: { a: 0, k: w }, lc: 2, lj: 2 });
    const tr = { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } };
    const layer = (ind, nm, shapes, sc) => ({ ddd: 0, ind, ty: 4, nm, sr: 1, ip: 0, op: 60, st: 0, bm: 0,
      ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [100, 100, 0] }, a: { a: 0, k: [0, 0, 0] },
        s: sc || { a: 0, k: [100, 100, 100] } }, ao: 0, shapes });
    return {
      v: '5.7.4', fr: 30, ip: 0, op: 60, w: 200, h: 200, nm: 'zed-check', ddd: 0, assets: [],
      layers: [
        layer(1, 'check', [{ ty: 'gr', it: [
          { ty: 'sh', ks: { a: 0, k: { c: false, v: [[-34, 2], [-10, 26], [36, -24]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]] } } },
          stroke(12), trim(16, 34), tr] }]),
        layer(2, 'ring', [{ ty: 'gr', it: [
          { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [150, 150] } },
          stroke(8), trim(0, 20), tr] }],
          { a: 1, k: [{ t: 30, s: [100, 100, 100], i: { x: [0.3, 0.3, 0.3], y: [1, 1, 1] }, o: { x: [0.5, 0.5, 0.5], y: [0, 0, 0] } }, { t: 38, s: [112, 112, 100] }, { t: 48, s: [100, 100, 100] }] })
      ]
    };
  };

  ZED.success = function (container, opts = {}) {
    if (has('lottie')) {
      container.innerHTML = '';
      const anim = lottie.loadAnimation({ container, renderer: 'svg', loop: false, autoplay: true, animationData: opts.animationData || ZED.checkLottie(opts.color) });
      if (has('confetti') && !reduce) setTimeout(() => confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors: opts.colors || ['#33ffb3', '#7c5cff', '#ff3d9a', '#ffffff'] }), 500);
      return anim;
    }
  };

  global.ZED = ZED;
})(window);
