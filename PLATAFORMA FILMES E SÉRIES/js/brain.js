// Cérebro 3D interativo (Three.js)
// Arraste para girar. Role/aproxime (ou faça pinça) para desintegrar o cérebro em pixels.
// Quando ele se desintegra por completo, dispara o evento "brain:dissolved" (leva ao login).
(function () {
    const canvas = document.getElementById('brainCanvas');
    if (!canvas) return;
    if (typeof THREE === 'undefined') { canvas.style.display = 'none'; return; }

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (e) {
        canvas.style.display = 'none';
        return;
    }
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);

    const landingEl = document.getElementById('landing');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);

    scene.add(new THREE.AmbientLight(0x6b4a9e, 0.9));
    const key = new THREE.DirectionalLight(0xe9d5ff, 1.1);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x9333ea, 2.4, 22);
    rim.position.set(-4, -1, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0xc084fc, 1.3, 22);
    fill.position.set(4, -2, 3);
    scene.add(fill);

    // Ruído "ondulado" que cria os giros e sulcos do córtex
    function ridge(x, y, z) {
        const a = Math.sin(x * 6.0 + Math.sin(y * 4.0 + z * 2.0) * 1.6);
        const b = Math.sin(y * 7.0 + Math.sin(z * 5.0 + x * 3.0) * 1.4);
        const c = Math.sin(z * 6.5 + Math.sin(x * 4.5 + y * 3.0) * 1.5);
        return 1 - Math.abs(a * b + c * 0.5); // -0.5 .. 1
    }
    const clamp01 = v => Math.min(1, Math.max(0, v));
    const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };

    const dark = new THREE.Color(0x3b1a73);
    const light = new THREE.Color(0xb68cf5);
    const tmp = new THREE.Color();

    // ----- Cérebro (cerebrum) -----
    const cerebrumGeo = new THREE.SphereGeometry(1, 200, 140);
    (function () {
        const pos = cerebrumGeo.attributes.position;
        const col = new Float32Array(pos.count * 3);
        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
            const g = ridge(x * 1.1, y * 1.1, z * 1.1);
            const r = 1 + 0.055 * g;

            let px = x * 1.2 * r;
            let py = y * 0.85 * r;
            let pz = z * 1.45 * r;

            if (py < -0.3) py = -0.3 + (py + 0.3) * 0.5; // base achatada

            // lobo temporal (abaulado nas laterais)
            const t = Math.exp(-Math.pow(py + 0.32, 2) / 0.04) * Math.exp(-Math.pow(pz - 0.25, 2) / 0.6);
            px += Math.sign(x) * 0.12 * t;

            // fissura longitudinal entre os hemisférios
            const f = Math.exp(-(px * px) / 0.01);
            py -= 0.2 * f * clamp01((py + 0.2) / 0.6);

            pos.setXYZ(i, px, py, pz);

            tmp.copy(dark).lerp(light, clamp01((g + 0.5) / 1.5));
            tmp.multiplyScalar(1 - 0.6 * f);
            col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
        }
        cerebrumGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        cerebrumGeo.computeVertexNormals();
    })();

    const brainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15, transparent: true });
    const cerebrum = new THREE.Mesh(cerebrumGeo, brainMat);

    // ----- Cerebelo -----
    const cbGeo = new THREE.SphereGeometry(0.62, 96, 64);
    (function () {
        const pos = cbGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
            const folds = 0.5 + 0.5 * Math.sin(y * 46 + Math.sin(x * 5) * 0.6);
            const r = 1 + 0.03 * folds;
            pos.setXYZ(i, x * 1.0 * r, y * 0.62 * r, z * 0.8 * r);
        }
        cbGeo.computeVertexNormals();
    })();
    const cbMat = new THREE.MeshStandardMaterial({ color: 0x7e3fd1, roughness: 0.55, metalness: 0.1, transparent: true });
    const cerebellum = new THREE.Mesh(cbGeo, cbMat);
    cerebellum.position.set(0, -0.62, -1.05);

    // ----- Tronco encefálico -----
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x6d28d9, roughness: 0.6, transparent: true });
    const stemGeo = new THREE.CylinderGeometry(0.17, 0.12, 0.8, 24, 8);
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.set(0, -0.98, -0.4);
    stem.rotation.x = 0.35;

    const brain = new THREE.Group();
    brain.add(cerebrum, cerebellum, stem);
    brain.position.y = 0.2;
    scene.add(brain);

    // ----- Nuvem de "pixels" (usada na desintegração) -----
    const P = [], C = [];
    function addCloud(geo, matrix, constColor) {
        const pos = geo.attributes.position;
        const col = geo.attributes.color;
        const v = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
            v.fromBufferAttribute(pos, i).applyMatrix4(matrix);
            P.push(v.x, v.y, v.z);
            if (col) C.push(col.getX(i), col.getY(i), col.getZ(i));
            else C.push(constColor.r, constColor.g, constColor.b);
        }
    }
    cerebellum.updateMatrix();
    stem.updateMatrix();
    addCloud(cerebrumGeo, new THREE.Matrix4(), null);
    addCloud(cbGeo, cerebellum.matrix, new THREE.Color(0x7e3fd1));
    addCloud(new THREE.CylinderGeometry(0.17, 0.12, 0.8, 36, 40, true), stem.matrix, new THREE.Color(0x6d28d9));

    const count = P.length / 3;
    const dirs = new Float32Array(count * 3);
    const rands = new Float32Array(count);
    for (let i = 0; i < count; i++) {
        let dx = P[i * 3] + (Math.random() - 0.5) * 0.9;
        let dy = P[i * 3 + 1] + (Math.random() - 0.5) * 0.9;
        let dz = P[i * 3 + 2] + (Math.random() - 0.5) * 0.9;
        const l = Math.hypot(dx, dy, dz) || 1;
        dirs[i * 3] = dx / l; dirs[i * 3 + 1] = dy / l; dirs[i * 3 + 2] = dz / l;
        rands[i] = Math.random();
    }

    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3));
    cloudGeo.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(C), 3));
    cloudGeo.setAttribute('aDir', new THREE.BufferAttribute(dirs, 3));
    cloudGeo.setAttribute('aRand', new THREE.BufferAttribute(rands, 1));

    const cloudMat = new THREE.ShaderMaterial({
        uniforms: {
            uDissolve: { value: 0 },
            uTime: { value: 0 },
            uSize: { value: 2.2 },
            uPixelRatio: { value: pixelRatio }
        },
        vertexShader: `
            attribute vec3 aColor;
            attribute vec3 aDir;
            attribute float aRand;
            uniform float uDissolve;
            uniform float uTime;
            uniform float uSize;
            uniform float uPixelRatio;
            varying vec3 vColor;
            varying float vAlpha;
            void main() {
                float t = clamp((uDissolve - aRand * 0.5) / 0.5, 0.0, 1.0);
                t = t * t * (3.0 - 2.0 * t);
                vec3 p = position + aDir * t * (1.4 + aRand * 3.2);
                p += vec3(sin(uTime * 1.5 + aRand * 40.0),
                          cos(uTime * 1.3 + aRand * 31.0),
                          sin(uTime * 1.1 + aRand * 17.0)) * 0.07 * t;
                vec4 mv = modelViewMatrix * vec4(p, 1.0);
                gl_Position = projectionMatrix * mv;
                float s = uSize * (1.0 + t * 1.6);
                gl_PointSize = min(s * uPixelRatio * (6.0 / max(-mv.z, 0.1)), 28.0);
                vColor = aColor * 1.5 + 0.08;
                vAlpha = mix(0.28, 0.95, smoothstep(0.0, 0.3, uDissolve));
            }
        `,
        fragmentShader: `
            varying vec3 vColor;
            varying float vAlpha;
            void main() {
                gl_FragColor = vec4(vColor, vAlpha);
            }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });
    const cloud = new THREE.Points(cloudGeo, cloudMat);
    cloud.frustumCulled = false;
    brain.add(cloud);

    // ----- Tamanho / câmera -----
    let baseZ = 7;
    function resize() {
        const host = canvas.parentElement;
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        baseZ = camera.aspect < 1 ? 7 / Math.max(camera.aspect, 0.5) * 0.85 : 7;
        camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);
    resize();

    // ----- Interação -----
    const ZOOM_MIN = 0.3, ZOOM_MAX = 1.5;
    let zoom = 1, zoomTarget = 1;
    let dissolve = 0, triggered = false;

    let dragging = false, lastX = 0, lastY = 0;
    let rotX = 0.15, rotY = -0.9, velX = 0, velY = 0;
    let mouseX = 0;
    const pointers = new Map();
    let pinchDist = 0;

    const setZoom = v => { zoomTarget = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, v)); };

    canvas.addEventListener('pointerdown', e => {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { }
        if (pointers.size === 1) {
            dragging = true;
            lastX = e.clientX; lastY = e.clientY;
            document.body.classList.add('dragging');
        } else if (pointers.size === 2) {
            const [a, b] = [...pointers.values()];
            pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
        }
    });
    canvas.addEventListener('pointermove', e => {
        if (!pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (pointers.size >= 2) { // pinça = aproximar / afastar
            const [a, b] = [...pointers.values()];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (pinchDist > 0 && d > 0) setZoom(zoomTarget * (pinchDist / d));
            pinchDist = d;
            return;
        }
        if (!dragging) return;
        velY = (e.clientX - lastX) * 0.006;
        velX = (e.clientY - lastY) * 0.006;
        rotY += velY;
        rotX = Math.max(-1, Math.min(1, rotX + velX));
        lastX = e.clientX; lastY = e.clientY;
    });
    const endPointer = e => {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) pinchDist = 0;
        if (pointers.size === 0) {
            dragging = false;
            document.body.classList.remove('dragging');
        } else if (pointers.size === 1) {
            const p = [...pointers.values()][0];
            lastX = p.x; lastY = p.y;
        }
    };
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('wheel', e => {
        e.preventDefault();
        setZoom(zoomTarget + e.deltaY * 0.0012);
    }, { passive: false });
    window.addEventListener('pointermove', e => { mouseX = (e.clientX / window.innerWidth) * 2 - 1; });

    // ----- Loop -----
    let running = true;
    const t0 = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 3);

    function frame(now) {
        if (!running) return;
        requestAnimationFrame(frame);
        const t = (now - t0) / 1000;

        if (!dragging) {
            rotY += velY + 0.0025;
            rotX += velX + (0.12 - rotX) * 0.02;
            velX *= 0.95; velY *= 0.95;
        }
        brain.rotation.y = rotY;
        brain.rotation.x = rotX;

        const intro = ease(Math.min(1, t / 1.6));
        brain.scale.setScalar(intro * (1 + 0.012 * Math.sin(t * 1.6)));

        // aproximar => desintegrar
        zoom += (zoomTarget - zoom) * 0.12;
        const closeness = clamp01((0.95 - zoom) / (0.95 - 0.34));
        dissolve += (closeness - dissolve) * 0.2;

        const solid = 1 - smooth(0.02, 0.4, dissolve);
        [brainMat, cbMat, stemMat].forEach(m => {
            m.opacity = solid;
            m.depthWrite = solid > 0.99;
        });
        cerebrum.visible = cerebellum.visible = stem.visible = solid > 0.01;

        cloudMat.uniforms.uDissolve.value = dissolve;
        cloudMat.uniforms.uTime.value = t;
        if (landingEl) landingEl.style.setProperty('--dissolve', dissolve.toFixed(3));

        if (dissolve > 0.985 && !triggered) {
            triggered = true;
            window.dispatchEvent(new CustomEvent('brain:dissolved'));
        } else if (dissolve < 0.9) {
            triggered = false;
        }

        camera.position.set(0, 0.15, baseZ * zoom);
        rim.position.x = -4 + mouseX * 3;

        renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);

    // Controle externo
    window.NeuroBrain = {
        pause() { running = false; },
        resume() {
            if (running) return;
            running = true;
            resize();
            requestAnimationFrame(frame);
        },
        // o cérebro volta a se formar
        reset() { zoomTarget = 1; triggered = false; }
    };
})();