const moviesData = [
    {
        id: "woo",
        title: "Uma Advogada Extraordinária",
        type: "Série",
        category: "Autismo",
        year: 2022,
        poster: "assets/capa/uma-advogada-extraordinaria.capa.jpg",
        banner: "assets/banner/uma-advogada-extraordinaria.jpg", 
        description: "Brilhante e no espectro autista, a jovem advogada Woo Young-woo enfrenta desafios no tribunal e no dia a dia ao ingressar em um grande escritório de advocacia.",
        representation: "Mostra uma perspetiva detalhada e positiva de uma profissional autista a destacar-se na sua área com inteligência singular e foco profundo.",
        sensoryNotes: "Contém sons de escritórios movimentados e transições rápidas ocasionais.",
        platform: "Netflix",
        streamUrl: "https://www.netflix.com/br/title/81518991",
        platforms: ["netflix"]
    },
    {
        id: "1",
        title: "Atypical",
        type: "Série",
        category: "Autismo",
        year: 2017,
        poster: "assets/capa/atypical.capa.jpg",
        banner: "assets/banner/atypical..jpg",
        description: "Sam é um jovem de 18 anos no espectro autista que decide procurar a sua própria independência e um relacionamento.",
        representation: "Explora de forma sensível a busca por autonomia, rotinas e interesses específicos.",
        sensoryNotes: "Contém algumas cenas com sons intensos para simular sobrecarga sensorial.",
        platform: "Netflix",
        streamUrl: "https://www.netflix.com/title/80117540",
        platforms: ["netflix"]
    },
    {
        id: "2",
        title: "The Good Doctor",
        type: "Série",
        category: "Savant",
        year: 2017,
        poster: "assets/capa/the-good-doctor.capa.jpg",
        banner: "assets/banner/The-Good-Doctor.jpg",
        description: "Um jovem cirurgião com autismo e síndrome de Savant muda-se para um prestigiado hospital.",
        representation: "Demonstra habilidades de memória visual e raciocínio lógico excecionais.",
        sensoryNotes: "Ambiente hospitalar com alarmes sonoros constantes e situações de stress.",
        platform: "Netflix",
        streamUrl: "https://www.netflix.com/br/title/80176893",
        platforms: ["netflix", "prime"]
    },
    {
        id: "3",
        title: "Percy Jackson & Os Olimpianos",
        type: "Série",
        category: "TDAH",
        year: 2023,
        poster: "assets/capa/percy-jackson.capa.jpg",
        banner: "assets/banner/percy-jackson.jpg",
        description: "Percy descobre que é um semideus e que o TDAH e a Dislexia são reflexos de combate avançados.",
        representation: "Ressignifica o TDAH e a Dislexia como superpoderes e traços adaptativos.",
        sensoryNotes: "Efeitos visuais rápidos e batalhas dinâmicas com flashes.",
        platform: "Disney+",
        streamUrl: "https://www.disneyplus.com/pt-br",
        platforms: ["disney"]
    },
    {
        id: "4",
        title: "Como Estrelas na Terra",
        type: "Filme",
        category: "Dislexia",
        year: 2007,
        poster: "assets/capa/como-estrelas-na-terra.capa.jpg",
        banner: "assets/banner/como-estrelas-na-terra.jpg",
        description: "Ishaan é um rapaz com dislexia que enfrenta dificuldades até encontrar um professor inspirador.",
        representation: "Retrata com profunda sensibilidade os desafios da dislexia e o ensino empático.",
        sensoryNotes: "Filme emocionante, de ritmo suave.",
        platform: "Youtube",
        streamUrl: "https://youtu.be/0L1robcSPwo?si=230B-cJaG2gXsNYd",
        platforms: []
    },
    {
        id: "5",
        title: "Amor no Espectro",
        type: "Série",
        category: "Autismo",
        year: 2019,
        poster: "assets/capa/amor-no-espectro.capa.jpg",
        banner: "assets/banner/amor-no-espectro.jpg",
        description: "Um reality show documental que acompanha jovens adultos no espectro autista enquanto navegam pelo mundo dos encontros amorosos e relacionamentos.",
        representation: "Mostra relacionamentos genuínos e reais sob a perspetiva de pessoas autistas, abordando comunicação, afinidades e encontros amorosos.",
        sensoryNotes: "Formato de documentário leve, sem edições agressivas ou sobrecarga sensorial.",
        platform: "Netflix",
        streamUrl: "https://www.netflix.com/title/81265627",
        platforms: ["netflix"]
    },
    {
        id: "6",
        title: "Heartbreak High: O Ano Poente",
        type: "Série",
        category: "Autismo",
        year: 2022,
        poster: "https://www.papodecinema.com.br/wp-content/uploads/2026/03/20260326-heartbreak-high-onde-tudo-acontece-papo-de-cinema-cartaz-t03.webp",
        banner: "assets/banner/heartbreak-high.jpg",
        description: "Série australiana que retrata a adolescência e a dinâmica escolar através de um grupo de jovens num colégio secundário.",
        representation: "Traz a personagem autista Quinni, interpretada por uma atriz também autista (Chloe Hayden), abordando de forma realista masking, estresse social e sobrecarga sensorial.",
        sensoryNotes: "Contém música alta, festas com luzes estroboscópicas e cenas de conflito emocional intenso.",
        platform: "Netflix",
        streamUrl: "https://www.netflix.com/title/81342553",
        platforms: ["netflix"]
    },
    {
        id: "7",
        title: "Move to Heaven",
        type: "Série",
        category: "Autismo",
        year: 2021,
        poster: "assets/capa/move-to-heaven.capa.jpg",
        banner: "assets/banner/move-to-heaven..jpg",
        description: "Apresenta Geu-ru, um jovem autista que trabalha com o pai e o tio organizando os pertences de pessoas falecidas.",
        representation: "Apresenta a necessidade vital de rotinas, a atenção meticulosa aos detalhes e a forma única como o protagonista processa o luto e a empatia.",
        sensoryNotes: "Trata de temas delicados como luto e perda. Ritmo calmo, mas com momentos emocionais fortes.",
        platform: "Netflix",
        streamUrl: "https://www.netflix.com/title/81090386",
        platforms: ["netflix"]
    },
    {
        id: "8",
        title: "Temple Grandin",
        type: "Filme",
        category: "Autismo",
        year: 2010,
        poster: "assets/capa/temple-grandin.capa.jpg",
        banner: "assets/banner/temple-grandin.jpg",
        description: "Filme biográfico baseado na história real de Temple Grandin, uma cientista e ativista autista que revolucionou a indústria pecuária.",
        representation: "Ilustra o pensamento em imagens (pensamento visual), o hiperfoco em temas de interesse e a sensibilidade ao toque e barulhos.",
        sensoryNotes: "Contém simulações visuais e sonoras de como Grandin percebe o ambiente ao seu redor.",
        platform: "HBO Max",
        streamUrl: "https://www.hbomax.com/br/pt/movie/670fcfdd-b70b-4826-8966-66370ee59e7d?utm_source=universal_search",
        platforms: ["max", "prime"]
    },
    {
        id: "9",
        title: "Rain Man",
        type: "Filme",
        category: "Savant",
        year: 1988,
        poster: "assets/capa/rain-man.capa.jpg",
        banner: "assets/banner/rain-man.jpg",
        description: "Clássico do cinema que acompanha a jornada de dois irmãos, sendo um deles um homem autista com habilidades numéricas extraordinárias.",
        representation: "Um dos marcos do cinema a retratar a Síndrome de Savant e o autismo, focando em memórias fotográficas e rigidez de rotina.",
        sensoryNotes: "Cenas com momentos de ansiedade elevada do protagonista diante de quebras imprevistas de rotina.",
        platform: "Prime Video",
        streamUrl: "https://www.primevideo.com",
        platforms: ["prime", "apple"]
    },
    {
        id: "10",
        title: "Tudo Que Quero",
        type: "Filme",
        category: "Autismo",
        year: 2017,
        poster: "assets/capa/tudo-que-quero.capa.jpg",
        banner: "assets/banner/tudo-que-quero.png",
        description: "Wendy é uma jovem autista fã de Star Trek que foge de sua instituição para entregar um roteiro em um concurso em Hollywood.",
        representation: "Destaca a busca por independência, a paixão por hiperfocos (Star Trek) e como a protagonista lida com estímulos do mundo exterior fora de sua zona de conforto.",
        sensoryNotes: "Cenas em estradas e cidades movimentadas com ruídos urbanos e trânsito intenso.",
        platform: "Prime Video",
        streamUrl: "https://www.primevideo.com",
        platforms: ["prime"]
    },
    {
        id: "11",
        title: "O Farol das Orcas",
        type: "Filme",
        category: "Autismo",
        year: 2016,
        poster: "https://media.themoviedb.org/t/p/w440_and_h660_face/hHEYA3MhmauRQ3kit0ewQ9KtgNW.jpg",
        banner: "assets/banner/o-farol-das-orcas.jpg",
        description: "Uma mãe viaja com seu filho autista até a Patagônia para que ele tenha contato com um guardião de parques e as orcas da região.",
        representation: "Explora a relação entre conexões com a natureza e animais e a regulação emocional de crianças autistas.",
        sensoryNotes: "Ambiente calmo e natural na maior parte do tempo, com sons suaves do oceano.",
        platform: "Netflix",
        streamUrl: "https://www.netflix.com/title/80134483",
        platforms: ["netflix"]
    },
    {
        id: "12",
        title: "Vida Animada",
        type: "Filme",
        category: "Autismo",
        year: 2016,
        poster: "assets/capa/vida-animada.capa.jpg",
        banner: "assets/banner/vida-animada.jpg",
        description: "A inspiradora história real de Owen Suskind, um jovem que encontrou nas animações e falas da Disney um meio para se comunicar com o mundo.",
        representation: "Demonstra como hiperfocos e o interesse profundo por narrativas animadas podem servir de ponte para o desenvolvimento da linguagem e expressão das emoções.",
        sensoryNotes: "Inclui trechos de filmes da Disney com sons e músicas conhecidas de animação.",
        platform: "Prime Video",
        streamUrl: "https://www.primevideo.com",
        platforms: ["prime"]
    }
];

const gridAutismo = document.getElementById('grid-autismo');
const gridTdah = document.getElementById('grid-tdah');
const gridSearch = document.getElementById('grid-search');
const secSearch = document.getElementById('sec-search');
const secAutismo = document.getElementById('sec-autismo');
const secTdah = document.getElementById('sec-tdah');
const searchInput = document.getElementById('searchInput');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link[data-nav]');

const heroBanner = document.getElementById('heroBanner');
const heroTitle = document.getElementById('heroTitle');
const heroDesc = document.getElementById('heroDesc');
const heroWatchBtn = document.getElementById('heroWatchBtn');
const heroInfoBtn = document.getElementById('heroInfoBtn');

const movieModal = document.getElementById('movieModal');
const modalClose = document.getElementById('modalClose');
const modalBanner = document.getElementById('modalBanner');
const modalTitle = document.getElementById('modalTitle');
const modalType = document.getElementById('modalType');
const modalTag = document.getElementById('modalTag');
const modalYear = document.getElementById('modalYear');
const modalDesc = document.getElementById('modalDesc');
const modalRepresentation = document.getElementById('modalRepresentation');
const modalSensory = document.getElementById('modalSensory');
const modalPlatforms = document.getElementById('modalPlatforms');
const modalFavBtn = document.getElementById('modalFavBtn');
const modalWatchedBtn = document.getElementById('modalWatchedBtn');

// ===== Plataformas de streaming (Padronizadas em Roxo) =====
const PLATFORMS = [
    { key: 'netflix', label: 'Netflix',    short: 'Netflix',   cls: 'plat-roxo', search: q => `https://www.netflix.com/search?q=${q}` },
    { key: 'prime',   label: 'Prime Video', short: 'Prime',    cls: 'plat-roxo', search: q => `https://www.primevideo.com/search/?phrase=${q}` },
    { key: 'max',     label: 'Max',         short: 'Max',      cls: 'plat-roxo', search: q => `https://www.hbomax.com/br/pt/search?q=${q}` },
    { key: 'disney',  label: 'Disney+',     short: 'Disney+',  cls: 'plat-roxo', search: q => `https://www.disneyplus.com/pt-br/search?q=${q}` }
];

function platformKeyOf(name) {
    const n = (name || '').toLowerCase();
    if (n.includes('netflix')) return 'netflix';
    if (n.includes('prime')) return 'prime';
    if (n.includes('max')) return 'max';
    if (n.includes('disney')) return 'disney';
    return null;
}

function getPlatformLinks(movie) {
    const q = encodeURIComponent(movie.title);
    const directKey = platformKeyOf(movie.platform);
    const keys = Array.isArray(movie.platforms) && movie.platforms.length
        ? movie.platforms
        : [directKey].filter(Boolean);

    const links = PLATFORMS.filter(p => keys.includes(p.key)).map(p => ({
        label: p.label,
        short: p.short,
        cls: 'plat-roxo',
        url: p.key === directKey ? movie.streamUrl : p.search(q),
        direct: p.key === directKey
    }));

    if (!directKey && movie.platform) {
        links.unshift({ label: movie.platform, short: movie.platform, cls: 'plat-roxo', url: movie.streamUrl, direct: true });
    }
    return links;
}

// ===== Perfil =====
const STORE_KEY = 'neuroflix_profile';
let profile = loadProfile();
let activeProfileTab = 'favorites';

// Favoritos e assistidos ficam separados por conta (e-mail)
const DATA_KEY = email => `neuroflix_data_${email}`;

function loadUserData(email) {
    try {
        const d = JSON.parse(localStorage.getItem(DATA_KEY(email)));
        if (d && typeof d === 'object') {
            return {
                favorites: Array.isArray(d.favorites) ? d.favorites : [],
                watched: Array.isArray(d.watched) ? d.watched : []
            };
        }
    } catch (e) { }
    return { favorites: [], watched: [] };
}

function loadProfile() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORE_KEY));
        if (saved && typeof saved === 'object' && saved.user && saved.email) {
            return { user: saved.user, email: saved.email, ...loadUserData(saved.email) };
        }
    } catch (e) { }
    return { user: null, email: null, favorites: [], watched: [] };
}

function saveProfile() {
    try {
        localStorage.setItem(STORE_KEY, JSON.stringify({ user: profile.user, email: profile.email }));
        if (profile.email) {
            localStorage.setItem(DATA_KEY(profile.email), JSON.stringify({ favorites: profile.favorites, watched: profile.watched }));
        }
    } catch (e) { }
}

const isFav = id => profile.favorites.includes(id);
const isWatched = id => profile.watched.includes(id);

function toggleInList(listName, id) {
    if (!profile.user) {
        openProfile();
        return false;
    }
    const list = profile[listName];
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1); else list.push(id);
    saveProfile();
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    setupHeroCarousel();
    setupLogoDots();
    renderMovies(moviesData);
    setupEvents();
    setupDropdown();
    setupProfile();
});

function setupHero(movie) {
    if (heroBanner && movie) {
        const heroBg = document.getElementById('heroBg');
        const badge2 = document.getElementById('heroBadge2');
        const badge3 = document.getElementById('heroBadge3');
        if (heroBg) heroBg.style.backgroundImage = `url('${movie.banner}')`;
        if (badge2) badge2.textContent = movie.category.toUpperCase();
        if (badge3) badge3.classList.add('hidden');
        heroTitle.textContent = movie.title;
        heroDesc.textContent = movie.description;
        heroWatchBtn.href = movie.streamUrl;
        heroWatchBtn.innerHTML = `<i class="fa-solid fa-play"></i> Assistir na ${movie.platform}`;
        heroInfoBtn.onclick = () => openModal(movie.id);
    }
}

// ===== Carrossel do Hero =====
const HERO_IDS = ['woo', '1', '2', '6', '7', '8'];
let heroIndex = 0;
let heroTimer = null;

function goToHero(i) {
    heroIndex = (i + HERO_IDS.length) % HERO_IDS.length;
    heroBanner.classList.add('fading');
    setTimeout(() => {
        setupHero(moviesData.find(m => m.id === HERO_IDS[heroIndex]));
        document.querySelectorAll('.hero-dot').forEach((d, idx) => d.classList.toggle('active', idx === heroIndex));
        heroBanner.classList.remove('fading');
    }, 300);
}

function restartHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goToHero(heroIndex + 1), 7000);
}

function setupHeroCarousel() {
    if (!heroBanner) return;
    const dotsBox = document.getElementById('heroDots');
    dotsBox.innerHTML = HERO_IDS.map((_, i) =>
        `<button type="button" class="hero-dot${i === 0 ? ' active' : ''}" aria-label="Destaque ${i + 1}"></button>`
    ).join('');
    dotsBox.querySelectorAll('.hero-dot').forEach((d, i) => d.addEventListener('click', () => { goToHero(i); restartHeroTimer(); }));
    document.getElementById('heroPrev').addEventListener('click', () => { goToHero(heroIndex - 1); restartHeroTimer(); });
    document.getElementById('heroNext').addEventListener('click', () => { goToHero(heroIndex + 1); restartHeroTimer(); });

    setupHero(moviesData.find(m => m.id === HERO_IDS[0]));
    restartHeroTimer();
}

// ===== Logo pontilhada animada (estilo Sony) =====
function setupLogoDots() {
    initDotLogo(document.getElementById('logoDots'), 76);
}

// Desenha a logo pontilhada animada em qualquer <canvas> (usada na navbar e no loader)
function initDotLogo(canvas, size) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const rings = 6;
    const gap = (size / 2 - 3) / rings;
    const dots = [{ ring: 0, r: 0, a: 0 }];
    for (let ring = 1; ring <= rings; ring++) {
        const n = ring * 6;
        for (let k = 0; k < n; k++) dots.push({ ring, r: ring * gap, a: (k / n) * Math.PI * 2 });
    }

    function draw(t) {
        ctx.clearRect(0, 0, size, size);
        const c = size / 2;
        dots.forEach(d => {
            const rot = t * 0.00025 * (d.ring % 2 ? 1 : -1);
            const x = c + Math.cos(d.a + rot) * d.r;
            const y = c + Math.sin(d.a + rot) * d.r;
            const wave = 0.5 + 0.5 * Math.sin(t * 0.003 - d.ring * 0.9 + Math.sin(d.a * 2) * 0.6);
            ctx.globalAlpha = 0.4 + 0.6 * wave;
            ctx.fillStyle = wave > 0.6 ? '#c084fc' : '#9333ea';
            ctx.beginPath();
            ctx.arc(x, y, (0.6 + wave * 1.6) * (size / 76), 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        draw(0);
        return;
    }
    const loop = t => { draw(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
}

function createMovieCard(movie) {
    const platformButtons = getPlatformLinks(movie).map(p => `
        <a href="${p.url}" target="_blank" rel="noopener noreferrer"
           class="plat-btn ${p.cls}"
           title="Assistir/Buscar na ${p.label}"
           onclick="event.stopPropagation()">${p.short}</a>
    `).join('');

    return `
        <div class="movie-card" data-id="${movie.id}" onclick="openModal('${movie.id}')">
            <div class="poster-wrapper">
                <img src="${movie.poster}" alt="${movie.title}" class="poster-img" loading="lazy">
                <span class="badge-tag">${movie.category}</span>
                <button type="button" class="btn-fav${isFav(movie.id) ? ' active' : ''}" data-id="${movie.id}"
                        title="Favoritar" aria-label="Favoritar ${movie.title}"
                        onclick="event.stopPropagation(); toggleFavorite('${movie.id}')">
                    <i class="${isFav(movie.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                ${isWatched(movie.id) ? '<span class="watched-flag"><i class="fa-solid fa-check"></i> Assistido</span>' : ''}
            </div>
            <div class="card-info">
                <h3 class="card-title">${movie.title}</h3>
                <div class="card-meta">
                    <span>${movie.type}</span>
                    <span>${movie.year}</span>
                </div>
                <div class="platform-row">${platformButtons}</div>
            </div>
        </div>
    `;
}

function showResults(list, title) {
    const h2 = secSearch.querySelector('.category-title');
    if (h2) h2.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> ${title}`;
    gridSearch.innerHTML = list.length > 0
        ? list.map(m => createMovieCard(m)).join('')
        : '<p style="color: #aaa; grid-column: 1/-1;">Nenhum título nesta lista.</p>';
    secAutismo.classList.add('hidden');
    secTdah.classList.add('hidden');
    secSearch.classList.remove('hidden');
}

function refreshView() {
    if (!secSearch.classList.contains('hidden')) {
        const cards = gridSearch.querySelectorAll('.movie-card');
        const ids = Array.from(cards).map(c => c.dataset.id);
        if (ids.length) {
            gridSearch.innerHTML = ids.map(id => createMovieCard(moviesData.find(m => m.id === id))).join('');
        }
    } else {
        renderMovies(moviesData);
    }
}

function toggleFavorite(id) {
    if (!toggleInList('favorites', id)) return;
    refreshView();
    updateModalActions(id);
    renderProfileList();
}

function toggleWatched(id) {
    if (!toggleInList('watched', id)) return;
    refreshView();
    updateModalActions(id);
    renderProfileList();
}

let currentModalId = null;

function updateModalActions(id) {
    if (currentModalId !== id) return;
    const fav = isFav(id);
    const watched = isWatched(id);
    modalFavBtn.classList.toggle('active', fav);
    modalFavBtn.innerHTML = `<i class="${fav ? 'fa-solid' : 'fa-regular'} fa-heart"></i> <span>${fav ? 'Nos favoritos' : 'Favoritar'}</span>`;
    modalWatchedBtn.classList.toggle('active', watched);
    modalWatchedBtn.innerHTML = `<i class="${watched ? 'fa-solid' : 'fa-regular'} fa-circle-check"></i> <span>${watched ? 'Assistido' : 'Marcar como assistido'}</span>`;
}

function renderMovies(data) {
    gridAutismo.innerHTML = '';
    gridTdah.innerHTML = '';

    const autismoMovies = data.filter(m => m.category === 'Autismo' || m.category === 'Savant');
    const tdahMovies = data.filter(m => m.category === 'TDAH' || m.category === 'Dislexia');

    autismoMovies.forEach(m => gridAutismo.innerHTML += createMovieCard(m));
    tdahMovies.forEach(m => gridTdah.innerHTML += createMovieCard(m));
}

function openModal(id) {
    const movie = moviesData.find(m => m.id === id);
    if (!movie) return;

    modalBanner.style.backgroundImage = `url('${movie.banner}')`;
    modalTitle.textContent = movie.title;
    modalType.textContent = movie.type;
    modalTag.textContent = movie.category;
    modalYear.textContent = movie.year;
    modalDesc.textContent = movie.description;
    modalRepresentation.textContent = movie.representation;
    modalSensory.textContent = movie.sensoryNotes;
    
    modalPlatforms.innerHTML = getPlatformLinks(movie).map(p => `
        <a href="${p.url}" target="_blank" rel="noopener noreferrer"
           class="platform-btn plat-roxo">
            <span><i class="fa-solid fa-play"></i> ${p.label}</span>
            <small>${p.direct ? 'Link direto' : 'Buscar'}</small>
        </a>
    `).join('');

    currentModalId = movie.id;
    updateModalActions(movie.id);

    movieModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    movieModal.classList.add('hidden');
    currentModalId = null;
    document.body.style.overflow = 'auto';
}

const DROPDOWN_FILTERS = {
    autismo:  { title: 'Espectro Autista (TEA)',     fn: m => m.category === 'Autismo' },
    tdah:     { title: 'TDAH',                       fn: m => m.category === 'TDAH' },
    dislexia: { title: 'Dislexia',                   fn: m => m.category === 'Dislexia' },
    savant:   { title: 'Síndrome de Savant',         fn: m => m.category === 'Savant' },
    real:     { title: 'Histórias reais',            fn: m => ['5', '8', '12'].includes(m.id) },
    calmo:    { title: 'Ritmo calmo (poucos gatilhos)', fn: m => ['4', '5', '7', '11'].includes(m.id) },
    recentes: { title: 'Lançamentos recentes',       fn: m => m.year >= 2022 },
    todos:    { title: 'Todos os títulos',           fn: () => true }
};

function setupDropdown() {
    const dropdown = document.getElementById('navDropdown');
    const toggle = document.getElementById('dropdownToggle');
    const items = document.querySelectorAll('.dropdown-item');
    const resultsTitle = 'Resultados da Busca';

    const setOpen = open => {
        if (!dropdown) return;
        dropdown.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    if (toggle && dropdown) {
        toggle.addEventListener('click', e => {
            e.stopPropagation();
            setOpen(!dropdown.classList.contains('open'));
        });
    }

    document.addEventListener('click', e => {
        if (dropdown && !dropdown.contains(e.target)) setOpen(false);
    });

    items.forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            const filter = DROPDOWN_FILTERS[item.dataset.filter];
            if (!filter) return;
            navLinks.forEach(l => l.classList.remove('active'));
            if (toggle) toggle.classList.add('active');
            items.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            showResults(moviesData.filter(filter.fn), filter.title);
            setOpen(false);
        });
    });

    navLinks.forEach(link => link.addEventListener('click', () => {
        if (toggle) toggle.classList.remove('active');
        items.forEach(i => i.classList.remove('active'));
        const h2 = secSearch.querySelector('.category-title');
        if (h2) h2.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> ${resultsTitle}`;
    }));
    
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            if (toggle) toggle.classList.remove('active');
            items.forEach(i => i.classList.remove('active'));
            const h2 = secSearch.querySelector('.category-title');
            if (h2) h2.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> ${resultsTitle}`;
        });
    }
}

const profileModal = document.getElementById('profileModal');
const profileLoggedOut = document.getElementById('profileLoggedOut');
const profileLoggedIn = document.getElementById('profileLoggedIn');

function openProfile() {
    renderProfile();
    profileModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProfile() {
    profileModal.classList.add('hidden');
    if (movieModal.classList.contains('hidden')) document.body.style.overflow = 'auto';
}

function renderProfile() {
    const user = profile.user;
    const avatar = document.getElementById('profileAvatar');
    const label = document.getElementById('profileBtnLabel');

    if (user) {
        const initial = user.charAt(0).toUpperCase();
        if (avatar) avatar.textContent = initial;
        if (label) label.textContent = user;
        const bigAvatar = document.getElementById('profileAvatarBig');
        const greeting = document.getElementById('profileGreeting');
        if (bigAvatar) bigAvatar.textContent = initial;
        if (greeting) greeting.textContent = `Olá, ${user}!`;
        if (profileLoggedOut) profileLoggedOut.classList.add('hidden');
        if (profileLoggedIn) profileLoggedIn.classList.remove('hidden');
        renderProfileList();
    } else {
        if (avatar) avatar.innerHTML = '<i class="fa-solid fa-user"></i>';
        if (label) label.textContent = 'Entrar';
        if (profileLoggedIn) profileLoggedIn.classList.add('hidden');
        if (profileLoggedOut) profileLoggedOut.classList.remove('hidden');
    }
}

function renderProfileList() {
    const list = document.getElementById('profileList');
    if (!list || !profile.user) return;

    const favCount = document.getElementById('favCount');
    const watchedCount = document.getElementById('watchedCount');
    if (favCount) favCount.textContent = profile.favorites.length;
    if (watchedCount) watchedCount.textContent = profile.watched.length;

    const ids = activeProfileTab === 'favorites' ? profile.favorites : profile.watched;
    const items = ids.map(id => moviesData.find(m => m.id === id)).filter(Boolean);

    list.innerHTML = items.length
        ? items.map(m => `
            <div class="mini-card" onclick="closeProfile(); openModal('${m.id}')">
                <img src="${m.poster}" alt="${m.title}" loading="lazy">
                <p title="${m.title}">${m.title}</p>
            </div>`).join('')
        : `<p class="empty-msg">${activeProfileTab === 'favorites'
            ? 'Nenhum favorito ainda.'
            : 'Nada marcado como assistido ainda.'}</p>`;
}

function setupProfile() {
    const btn = document.getElementById('profileBtn');
    const closeBtn = document.getElementById('profileClose');
    if (btn) btn.addEventListener('click', openProfile);
    if (closeBtn) closeBtn.addEventListener('click', closeProfile);
    if (profileModal) {
        profileModal.addEventListener('click', e => {
            if (e.target === profileModal) closeProfile();
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', e => {
            e.preventDefault();
            const input = document.getElementById('loginName');
            const name = input ? input.value.trim() : '';
            if (!name) return;
            profile.user = name;
            saveProfile();
            input.value = '';
            renderProfile();
            refreshView();
        });
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            profile.user = null;
            profile.email = null;
            profile.favorites = [];
            profile.watched = [];
            saveProfile();
            renderProfile();
            refreshView();
        });
    }

    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeProfileTab = tab.dataset.tab;
            renderProfileList();
        });
    });

    if (modalFavBtn) modalFavBtn.addEventListener('click', () => { if (currentModalId) toggleFavorite(currentModalId); });
    if (modalWatchedBtn) modalWatchedBtn.addEventListener('click', () => { if (currentModalId) toggleWatched(currentModalId); });

    renderProfile();
}

function setupEvents() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (movieModal) {
        movieModal.addEventListener('click', (e) => {
            if (e.target === movieModal) closeModal();
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const navType = link.getAttribute('data-nav');

            if (navType === 'inicio') {
                secSearch.classList.add('hidden');
                secAutismo.classList.remove('hidden');
                secTdah.classList.remove('hidden');
                renderMovies(moviesData);
            } else if (navType === 'Filmes') {
                const filtered = moviesData.filter(m => m.type === 'Filme');
                gridSearch.innerHTML = filtered.map(m => createMovieCard(m)).join('');
                secAutismo.classList.add('hidden');
                secTdah.classList.add('hidden');
                secSearch.classList.remove('hidden');
            } else if (navType === 'Séries') {
                const filtered = moviesData.filter(m => m.type === 'Série');
                gridSearch.innerHTML = filtered.map(m => createMovieCard(m)).join('');
                secAutismo.classList.add('hidden');
                secTdah.classList.add('hidden');
                secSearch.classList.remove('hidden');
            } else {
                const filtered = moviesData.filter(m => m.category === navType);
                gridSearch.innerHTML = filtered.map(m => createMovieCard(m)).join('');
                secAutismo.classList.add('hidden');
                secTdah.classList.add('hidden');
                secSearch.classList.remove('hidden');
            }
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();

            if (query === '') {
                secSearch.classList.add('hidden');
                secAutismo.classList.remove('hidden');
                secTdah.classList.remove('hidden');
                return;
            }

            const filtered = moviesData.filter(m => 
                m.title.toLowerCase().includes(query) ||
                m.category.toLowerCase().includes(query) ||
                m.description.toLowerCase().includes(query)
            );

            gridSearch.innerHTML = filtered.length > 0 
                ? filtered.map(m => createMovieCard(m)).join('') 
                : '<p style="color: #aaa; grid-column: 1/-1;">Nenhum resultado encontrado.</p>';

            secAutismo.classList.add('hidden');
            secTdah.classList.add('hidden');
            secSearch.classList.remove('hidden');
        });
    }
}