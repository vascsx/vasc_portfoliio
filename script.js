// Language toggle logic
const translations = {
    en: {
        home: 'Home',
        about: 'About',
        portfolio: 'Portfolio',
        skills: 'Skills',
        career: 'Career',
        recommendations: 'Recommendations',
        downloadCV: 'Download CV',
        letsTalk: "Let's talk",
        subtitle: 'QA Engineer',
        aboutBadge: 'About',
        aboutTitle: 'Anderson Vasconcelos',
        aboutHello: "👋 I'm Anderson Vieira de Vasconcelos",
        aboutDesc: "🔧 QA for over 2 years, working with manual testing and backend/frontend automation in financial/payment systems. I love digging into logs, metrics, observability and cloud to make sure everything runs smoothly.",
        portfolioTitle: 'Video Projects',
        portfolioSubtitle: "It's always good to know a little bit of editing",
        projectOverlay: "Your city's trash in a modern system",
        project1Name: 'VisGeo - Smart Waste Management',
        project1Overlay: 'VisGeo',
        project1Subtitle: "Your city's trash in a modern system",
        project2Name: 'E2E Testing Framework',
        project2Overlay: 'QA Automation',
        project2Subtitle: 'End-to-end testing framework',
        project3Name: 'DevOps Automation',
        project3Overlay: 'CI/CD Pipeline',
        project3Subtitle: 'Automated deployment workflow',
        skillsBadge: 'Skills · Experience',
        skillsTitle: 'Technologies & skills',
        skillsMainText: 'Techs I use daily',
        skillsOtherText: "Other techs I've used in projects",
        careerTitle: 'Career',
        careerBadge: 'Career',
        careerMainTitle: 'Journey so far',
        careerProfessional: 'Professional',
        careerAcademic: 'Academic',
        careerProfSubtitle: '2024 · Currently',
        careerAcadSubtitle: '2023 · Currently',
        careerJob1Title: 'Mid-level QA Analyst at Hyperlocal',
        careerJob1Desc: 'Working as a Mid QA at Hyperlocal, ensuring the quality of financial products. Working with backend and frontend test automation and microservices. Managing QA team, test plans, metrics and performance.',
        careerJob1Duration: '7 months',
        careerJob1Dates: 'August/2025 · Currently',
        careerJob2Title: 'Junior QA Analyst at Fitbank',
        careerJob2Desc: 'Working as a Junior Quality Analyst at Fitbank, ensuring the quality of financial products. Executed manual and automated tests in APIs and microservices with support for data validation, integrations and financial flows in distributed environments.',
        careerJob2Duration: '9 months',
        careerJob2Dates: 'November/2024 · August/2025',
        careerJob3Title: 'QA Trainee Analyst at Fitbank',
        careerJob3Desc: 'Working as a Quality Analyst Trainee at Fitbank, I performed tests in APIs and microservices in financial systems, focused on validation of flows, data and integrations.',
        careerJob3Duration: '6 months',
        careerJob3Dates: 'May/2024 · November/2025',
        careerEdu1Title: 'Associate Degree, Systems Analysis and Development',
        careerEdu1Desc: 'In the Systems Analysis and Development course at Unicesumar. Development of features in the main application and site. With React.js and Typescript in addition to studies in Next.js, Styled Components and architecture patterns.',
        careerEdu1Duration: '1 year and 6 months',
        careerEdu1Dates: 'February/2026 · August/2027',
        careerEdu2Title: "Bachelor's Degree, Computer Science - UFC",
        careerEdu2Desc: 'Development of features in the main application and site. With React.js and Typescript in addition to studies in Next.js, Styled Components and architecture patterns.',
        careerEdu2Duration: '5 years',
        careerEdu2Dates: 'February/2023 · December/2028',
        recommendationsTitle: 'Recommendations',
        recommendationsContent: 'Content will be added',
        alt: 'Avatar of Anderson Vasconcelos QA Engineer',
        lang: 'EN',
        langTitle: 'Change language',
        watchTag: 'Watch',
        footerCopyright: 'Copyright © Anderson Vasconcelos ·',
        downloadCV: 'Download CV',
        letsTalk: "Let's talk"
    },
    pt: {
        home: 'Início',
        about: 'Sobre mim',
        portfolio: 'Portfólio',
        skills: 'Habilidades',
        career: 'Carreira',
        recommendations: 'Recomendações',
        downloadCV: 'Baixar CV',
        letsTalk: 'Vamos conversar',
        subtitle: 'Engenheiro de QA',
        aboutBadge: 'Sobre mim',
        aboutTitle: 'Anderson Vasconcelos',
        aboutHello: '👋 Sou o Anderson Vieira de Vasconcelos',
        aboutDesc: '🔧 QA há mais de 2 anos, mexendo com testes manuais e automação backend e frontend em sistemas financeiros e meios de pagamento. Gosto de fuçar logs, métricas, observabilidade e cloud pra garantir que tudo funcione redondo.',
        portfolioTitle: 'Projetos em vídeos',
        portfolioSubtitle: 'Sempre é bom saber um pouquinho de edição',
        projectOverlay: 'O lixo da sua cidade em um sistema moderno',
        project1Name: 'VisGeo - Gestão Inteligente de Resíduos',
        project1Overlay: 'VisGeo',
        project1Subtitle: 'O lixo da sua cidade em um sistema moderno',
        project2Name: 'Framework de Testes E2E',
        project2Overlay: 'Automação QA',
        project2Subtitle: 'Framework de testes ponta a ponta',
        project3Name: 'Automação DevOps',
        project3Overlay: 'Pipeline CI/CD',
        project3Subtitle: 'Fluxo de implantação automatizado',
        skillsBadge: 'Skills · Experiências',
        skillsTitle: 'Tecnologias e habilidades',
        skillsMainText: 'Techs que uso no dia a dia',
        skillsOtherText: 'Outras techs com que já realizei projetos',
        careerTitle: 'Carreira',
        careerBadge: 'Carreira',
        careerMainTitle: 'Trajetória até aqui',
        careerProfessional: 'Área profissional',
        careerAcademic: 'Acadêmica',
        careerProfSubtitle: '2024 · Atualmente',
        careerAcadSubtitle: '2023 · Atualmente',
        careerJob1Title: 'Analista de QA Pleno na Hyperlocal',
        careerJob1Desc: 'Atuando como QA Pleno na Hyperlocal, garantindo a qualidade de produtos financeiros. Trabalhando com automação de testes backend e frontend e microsserviços. Gerenciando equipe de QA, planos de teste, métricas e performance.',
        careerJob1Duration: '7 meses',
        careerJob1Dates: 'Agosto/2025 · Atualmente',
        careerJob2Title: 'Analista de QA Júnior na Fitbank',
        careerJob2Desc: 'Atuei como Analista de Qualidade Júnior na Fitbank, garantindo a qualidade de produtos financeiros. Executei testes manuais e automatizados em APIs e microsserviços com suporte para validação de dados, integrações e fluxos financeiros em ambientes distribuídos.',
        careerJob2Duration: '9 meses',
        careerJob2Dates: 'Novembro/2024 · Agosto/2025',
        careerJob3Title: 'Analista de QA Trainee na Fitbank',
        careerJob3Desc: 'Atuei como Analista de Qualidade Trainee na Fitbank, realizei testes em APIs e microsserviços em sistemas financeiros, focado em validação de fluxos, dados e integrações.',
        careerJob3Duration: '6 meses',
        careerJob3Dates: 'Maio/2024 · Novembro/2025',
        careerEdu1Title: 'Superior, Análise e Desenvolvimento de Sistemas',
        careerEdu1Desc: 'No curso de Análise e Desenvolvimento de Sistemas pela Unicesumar. Desenvolvimento de features na aplicação principal e site. Com React.js e Typescript além de estudos em Next.js, Styled Components e padrões de arquitetura.',
        careerEdu1Duration: '1 ano e 6 meses',
        careerEdu1Dates: 'Fevereiro/2026 · Agosto/2027',
        careerEdu2Title: 'Bacharelado, Ciência da Computação - UFC',
        careerEdu2Desc: 'Desenvolvimento de features na aplicação principal e site. Com React.js e Typescript além de estudos em Next.js, Styled Components e padrões de arquitetura.',
        careerEdu2Duration: '5 anos',
        careerEdu2Dates: 'Fevereiro/2023 · Dezembro/2028',
        recommendationsTitle: 'Recomendações',
        recommendationsContent: 'Conteúdo será adicionado',
        alt: 'Avatar de Anderson Vasconcelos QA Engenheiro',
        lang: 'PT',
        langTitle: 'Mudar idioma',
        watchTag: 'Assistir',
        footerCopyright: 'Copyright © Anderson Vasconcelos ·',
        downloadCV: 'Baixar CV',
        letsTalk: 'Vamos conversar'
    }
};

let currentLang = 'en';


function setLanguage(lang) {
    const t = translations[lang];
    
    // Menu
    const navLinks = document.querySelectorAll('.nav-menu a');
    if (navLinks[0]) navLinks[0].textContent = t.home;
    if (navLinks[1]) navLinks[1].textContent = t.about;
    if (navLinks[2]) navLinks[2].textContent = t.portfolio;
    if (navLinks[3]) navLinks[3].textContent = t.skills;
    if (navLinks[4]) navLinks[4].textContent = t.career;
    
    // Hero
    const subtitle = document.querySelector('.subtitle');
    const btnPrimary = document.querySelector('.btn-primary');
    const btnSecondary = document.querySelector('.btn-secondary');
    if (subtitle) subtitle.textContent = t.subtitle;
    if (btnPrimary) btnPrimary.innerHTML = `${t.downloadCV} <i class="fas fa-download"></i>`;
    if (btnSecondary) btnSecondary.innerHTML = `<i class="fas fa-comment"></i> ${t.letsTalk}`;
    
    // About section
    const aboutBadge = document.querySelector('#about-badge span');
    const aboutTitle = document.querySelector('.about-title');
    const aboutHello = document.getElementById('about-hello');
    const aboutDesc = document.getElementById('about-desc');
    if (aboutBadge) aboutBadge.textContent = t.aboutBadge;
    if (aboutTitle) aboutTitle.textContent = t.aboutTitle;
    if (aboutHello) aboutHello.textContent = t.aboutHello;
    if (aboutDesc) aboutDesc.textContent = t.aboutDesc;
    
    // Portfolio section
    const portfolioTitle = document.querySelector('.portfolio-title');
    const portfolioSubtitle = document.querySelector('.portfolio-subtitle');
    if (portfolioTitle) portfolioTitle.textContent = t.portfolioTitle;
    if (portfolioSubtitle) portfolioSubtitle.textContent = t.portfolioSubtitle;
    
    // Project overlays
    const overlaySubtitles = document.querySelectorAll('.overlay-subtitle');
    const overlayTexts = document.querySelectorAll('.overlay-text');
    const projectNames = document.querySelectorAll('.project-name');
    
    if (overlayTexts[0]) overlayTexts[0].textContent = t.project1Overlay;
    if (overlaySubtitles[0]) overlaySubtitles[0].textContent = t.project1Subtitle;
    if (projectNames[0]) projectNames[0].textContent = t.project1Name;
    
    if (overlayTexts[1]) overlayTexts[1].textContent = t.project2Overlay;
    if (overlaySubtitles[1]) overlaySubtitles[1].textContent = t.project2Subtitle;
    if (projectNames[1]) projectNames[1].textContent = t.project2Name;
    
    if (overlayTexts[2]) overlayTexts[2].textContent = t.project3Overlay;
    if (overlaySubtitles[2]) overlaySubtitles[2].textContent = t.project3Subtitle;
    if (projectNames[2]) projectNames[2].textContent = t.project3Name;
    
    // Update watch tags
    const watchTags = document.querySelectorAll('.tag.watch');
    watchTags.forEach(tag => {
        tag.textContent = t.watchTag;
    });
    
    // Skills section
    const skillsBadge = document.querySelector('#skills-badge span');
    const skillsTitle = document.querySelector('.skills-title');
    const skillsMainText = document.getElementById('skills-main-text');
    const skillsOtherText = document.getElementById('skills-other-text');
    if (skillsBadge) skillsBadge.textContent = t.skillsBadge;
    if (skillsTitle) skillsTitle.textContent = t.skillsTitle;
    if (skillsMainText) skillsMainText.textContent = t.skillsMainText;
    if (skillsOtherText) skillsOtherText.textContent = t.skillsOtherText;
    
    // Career section
    const careerBadge = document.querySelector('#career-badge span');
    const careerTitle = document.querySelector('.career-title');
    const careerColumnTitles = document.querySelectorAll('.career-column-title');
    const careerColumnSubtitles = document.querySelectorAll('.career-column-subtitle');
    if (careerBadge) careerBadge.textContent = t.careerBadge;
    if (careerTitle) careerTitle.textContent = t.careerMainTitle;
    if (careerColumnTitles[0]) careerColumnTitles[0].textContent = t.careerProfessional;
    if (careerColumnTitles[1]) careerColumnTitles[1].textContent = t.careerAcademic;
    if (careerColumnSubtitles[0]) careerColumnSubtitles[0].textContent = t.careerProfSubtitle;
    if (careerColumnSubtitles[1]) careerColumnSubtitles[1].textContent = t.careerAcadSubtitle;
    
    // Career cards content
    const careerJobTitles = document.querySelectorAll('.career-job-title');
    const careerJobDescs = document.querySelectorAll('.career-job-description');
    const careerDurations = document.querySelectorAll('.career-duration');
    const careerDates = document.querySelectorAll('.career-dates');
    
    if (careerJobTitles[0]) careerJobTitles[0].textContent = t.careerJob1Title;
    if (careerJobDescs[0]) careerJobDescs[0].textContent = t.careerJob1Desc;
    if (careerDurations[0]) careerDurations[0].textContent = t.careerJob1Duration;
    if (careerDates[0]) careerDates[0].textContent = t.careerJob1Dates;
    
    if (careerJobTitles[1]) careerJobTitles[1].textContent = t.careerJob2Title;
    if (careerJobDescs[1]) careerJobDescs[1].textContent = t.careerJob2Desc;
    if (careerDurations[1]) careerDurations[1].textContent = t.careerJob2Duration;
    if (careerDates[1]) careerDates[1].textContent = t.careerJob2Dates;
    
    if (careerJobTitles[2]) careerJobTitles[2].textContent = t.careerJob3Title;
    if (careerJobDescs[2]) careerJobDescs[2].textContent = t.careerJob3Desc;
    if (careerDurations[2]) careerDurations[2].textContent = t.careerJob3Duration;
    if (careerDates[2]) careerDates[2].textContent = t.careerJob3Dates;
    
    if (careerJobTitles[3]) careerJobTitles[3].textContent = t.careerEdu1Title;
    if (careerJobDescs[3]) careerJobDescs[3].textContent = t.careerEdu1Desc;
    if (careerDurations[3]) careerDurations[3].textContent = t.careerEdu1Duration;
    if (careerDates[3]) careerDates[3].textContent = t.careerEdu1Dates;
    
    if (careerJobTitles[4]) careerJobTitles[4].textContent = t.careerEdu2Title;
    if (careerJobDescs[4]) careerJobDescs[4].textContent = t.careerEdu2Desc;
    if (careerDurations[4]) careerDurations[4].textContent = t.careerEdu2Duration;
    if (careerDates[4]) careerDates[4].textContent = t.careerEdu2Dates;
    
    // Image alt
    const profileImg = document.querySelector('.profile-placeholder img');
    const aboutImg = document.querySelector('.about-placeholder img');
    if (profileImg) profileImg.alt = t.alt;
    if (aboutImg) aboutImg.alt = t.alt;
    
    // Update language labels
    const langLabelEN = document.getElementById('langLabel');
    const langLabelPT = document.getElementById('langLabelPt');
    const langToggle = document.getElementById('langToggle');
    
    if (lang === 'en') {
        if (langLabelEN) langLabelEN.classList.add('active');
        if (langLabelPT) langLabelPT.classList.remove('active');
        if (langToggle) langToggle.checked = false;
    } else {
        if (langLabelEN) langLabelEN.classList.remove('active');
        if (langLabelPT) langLabelPT.classList.add('active');
        if (langToggle) langToggle.checked = true;
    }
    
    // Footer section
    const footerText = document.querySelector('.footer-text');
    if (footerText) {
        const yearSpan = document.querySelector('#footer-year');
        const year = yearSpan ? yearSpan.textContent : new Date().getFullYear();
        footerText.innerHTML = `${t.footerCopyright} <span id="footer-year">${year}</span>`;
    }
    
    // CTA Buttons
    const btnPrimaryEl = document.querySelector('.btn-primary');
    const btnSecondaryEl = document.querySelector('.btn-secondary');
    if (btnPrimaryEl) {
        const icon = btnPrimaryEl.querySelector('i');
        btnPrimaryEl.innerHTML = `${t.downloadCV} `;
        if (icon) btnPrimaryEl.appendChild(icon);
    }
    if (btnSecondaryEl) {
        const icon = btnSecondaryEl.querySelector('i');
        btnSecondaryEl.innerHTML = '';
        if (icon) btnSecondaryEl.appendChild(icon);
        btnSecondaryEl.innerHTML += ` ${t.letsTalk}`;
    }
    
    currentLang = lang;
}

// Language toggle switch
const langToggleInput = document.getElementById('langToggle');
if (langToggleInput) {
    langToggleInput.addEventListener('change', function () {
        const nextLang = this.checked ? 'pt' : 'en';
        setLanguage(nextLang);
    });
}

// Inicializa com o idioma atual
window.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
    // Update footer year automatically
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
});
// Smooth scrolling para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Atualizar link ativo no menu baseado no scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Animação ao rolar a página
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing after animation
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar seções para animação
const sections = document.querySelectorAll('.about-section, .portfolio-section, .skills-section, .career-section');
sections.forEach(section => {
    observer.observe(section);
});

// ========================================
// LOADING ANIMATION
// ========================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        // Remove do DOM após a animação
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);
});

// ========================================
// MENU HAMBURGUER
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}