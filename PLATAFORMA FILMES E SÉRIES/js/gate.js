// Fluxo de entrada: Landing (cérebro 3D) → Login (com tela de carregamento) → Plataforma
(function () {
    const $ = id => document.getElementById(id);
    const landing = $('landing');
    const loginPage = $('loginPage');
    const loader = $('loader');
    const cursor = $('cursor');
    if (!landing || !loginPage) return;

    document.body.classList.add('gated');
    initDotLogo($('landingLogo'), 56);
    initDotLogo($('loaderLogo'), 120);

    let loginOrigin = 'landing'; // de onde o login foi aberto: 'landing' ou 'site'

    // ----- utilidades de transição -----
    function show(el) {
        clearTimeout(el._t);
        el.classList.remove('hidden');
        void el.offsetWidth;
        el.classList.remove('leaving');
    }
    function hide(el) {
        el.classList.add('leaving');
        el._t = setTimeout(() => el.classList.add('hidden'), 700);
    }
    const isVisible = el => !el.classList.contains('hidden') && !el.classList.contains('leaving');

    // Tela de carregamento: logo em movimento + linha que cresce do centro
    let loaderTimer = null;
    function playLoader() {
        clearTimeout(loaderTimer);
        loader.classList.remove('run', 'done');
        void loader.offsetWidth;
        loader.classList.add('run');
        loaderTimer = setTimeout(() => {
            loader.classList.add('done');
            const input = $('gateEmail');
            if (input) setTimeout(() => input.focus(), 500);
        }, 2500);
    }

    function enterSite() {
        document.body.classList.remove('gated');
        hide(landing);
        hide(loginPage);
        if (window.NeuroBrain) window.NeuroBrain.pause();
        window.scrollTo(0, 0);
    }

    function openLogin(origin) {
        loginOrigin = origin || 'landing';
        document.body.classList.add('gated');
        show(loginPage);
        playLoader();       // a tela de carregamento só aparece na página de login
        if (loginOrigin === 'landing') {
            hide(landing);
            if (window.NeuroBrain) setTimeout(() => window.NeuroBrain.pause(), 700);
        }
    }

    function closeLogin() {
        if (loginOrigin === 'landing') {
            if (window.NeuroBrain) { window.NeuroBrain.reset(); window.NeuroBrain.resume(); }
            show(landing);
            hide(loginPage);
        } else {
            document.body.classList.remove('gated');
            hide(loginPage);
        }
    }

    // Entrar na plataforma (botão ou cérebro totalmente desintegrado)
    function goEnter() {
        if (!isVisible(landing)) return;
        if (profile.user) enterSite(); // já tem perfil salvo neste navegador
        else openLogin('landing');
    }

    // ----- eventos -----
    $('enterBtn').addEventListener('click', goEnter);
    window.addEventListener('brain:dissolved', goEnter);

    // ----- Login / cadastro com e-mail e senha -----
    // Obs.: tudo fica no navegador (localStorage). A senha é guardada só como hash com "sal".
    const ACC_KEY = 'neuroflix_accounts';
    const getAccounts = () => { try { return JSON.parse(localStorage.getItem(ACC_KEY)) || {}; } catch (e) { return {}; } };
    const setAccounts = a => { try { localStorage.setItem(ACC_KEY, JSON.stringify(a)); } catch (e) { } };

    async function hashPass(pass, salt) {
        const data = salt + ':' + pass;
        if (window.crypto && crypto.subtle) {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
            return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        // alternativa simples quando o navegador não oferece crypto.subtle
        let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
        for (let i = 0; i < data.length; i++) {
            const ch = data.charCodeAt(i);
            h1 = Math.imul(h1 ^ ch, 2654435761);
            h2 = Math.imul(h2 ^ ch, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
    }

    function makeSalt() {
        if (window.crypto && crypto.getRandomValues) {
            return Array.from(crypto.getRandomValues(new Uint8Array(8))).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        return Math.random().toString(16).slice(2, 18);
    }

    let mode = 'login'; // 'login' | 'register'
    const errorEl = $('gateError');
    const setError = msg => { errorEl.textContent = msg || ''; };

    function setMode(m) {
        mode = m;
        const reg = m === 'register';
        $('loginTitle').textContent = reg ? 'Criar conta' : 'Entrar';
        $('gateSubmitLabel').textContent = reg ? 'Criar conta' : 'Entrar';
        $('gateModeText').textContent = reg ? 'Já tem conta?' : 'Não tem conta?';
        $('gateModeBtn').textContent = reg ? 'Entrar' : 'Criar conta';
        $('gatePassword').setAttribute('autocomplete', reg ? 'new-password' : 'current-password');
        setError('');
    }
    $('gateModeBtn').addEventListener('click', () => setMode(mode === 'login' ? 'register' : 'login'));

    $('gateLoginForm').addEventListener('submit', async e => {
        e.preventDefault();
        const email = $('gateEmail').value.trim().toLowerCase();
        const pass = $('gatePassword').value;

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Digite um e-mail válido.');
        if (!pass) return setError('Digite sua senha.');

        const accounts = getAccounts();

        if (mode === 'register') {
            if (pass.length < 6) return setError('A senha precisa ter pelo menos 6 caracteres.');
            if (accounts[email]) return setError('Este e-mail já tem conta. Use "Entrar".');
            const salt = makeSalt();
            accounts[email] = { salt, hash: await hashPass(pass, salt) };
            setAccounts(accounts);
        } else {
            const acc = accounts[email];
            if (!acc) return setError('Conta não encontrada. Toque em "Criar conta".');
            if (await hashPass(pass, acc.salt) !== acc.hash) return setError('Senha incorreta.');
        }

        profile.user = email.split('@')[0];
        profile.email = email;
        Object.assign(profile, loadUserData(email));
        saveProfile();
        $('gatePassword').value = '';
        setError('');
        renderProfile();
        refreshView();
        enterSite();
    });

    $('gateGuestBtn').addEventListener('click', () => {
        if (loginOrigin === 'landing') enterSite();
        else closeLogin();
    });
    $('gateBackBtn').addEventListener('click', closeLogin);

    // O botão "Entrar" da navbar (e favoritar sem estar logado) leva para esta mesma página de login.
    // Logado: continua abrindo o perfil com favoritos/assistidos.
    const originalOpenProfile = openProfile;
    openProfile = function () {
        if (profile.user) originalOpenProfile();
        else openLogin('site');
    };

    // ----- cursor personalizado (estilo Resn) -----
    if (cursor && window.matchMedia('(hover: hover)').matches) {
        document.body.classList.add('has-cursor');
        let cx = window.innerWidth / 2, cy = window.innerHeight / 2, tx = cx, ty = cy;
        window.addEventListener('pointermove', e => {
            tx = e.clientX; ty = e.clientY;
            const t = e.target;
            cursor.classList.toggle('hover', !!(t.closest && t.closest('button, a, input')));
            cursor.classList.toggle('drag', t.id === 'brainCanvas');
        });
        (function loop() {
            cx += (tx - cx) * 0.2;
            cy += (ty - cy) * 0.2;
            cursor.style.transform = `translate(${cx}px, ${cy}px)`;
            requestAnimationFrame(loop);
        })();
    }
})();