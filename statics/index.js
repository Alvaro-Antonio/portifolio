// TypeIt Animation para Stack / Soft Skills
const stackItems = [
    "Código Limpo",
    "Resolução de Problemas",
    "Trabalho em Equipe",
    "Pensamento Crítico",
    "Adaptabilidade",
    "Aprendizado Contínuo",
    "Atenção aos Detalhes",
    "Gestão de Tempo"
];

if (document.querySelector("#stack") && typeof TypeIt !== "undefined") {
    const typeItInstance = new TypeIt("#stack", {
        speed: 100,
        loop: true
    });

    stackItems.forEach(item => {
        typeItInstance.type(item).pause(1000).delete();
    });

    typeItInstance.go();
}

// Dados Detalhados dos Projetos para o Modal
const projectDetails = {
    mfs: {
        title: "MyFastSurvey",
        img: "statics/img/mfs/mfs-home.PNG",
        description: "Plataforma em modelo SaaS desenvolvida para criação, distribuição e análise detalhada de pesquisas de opinião e formulários dinâmicos. Construída com backend robusto em Spring Boot, migrações de banco com Flyway, testes unitários automatizados com JUnit, frontend reativo com Angular e banco PostgreSQL.",
        stack: ["Spring Boot", "Flyway", "Angular", "JUnit", "PostgreSQL"],
        links: [
            { text: "Visitar Website", url: "https://myfastsurvey.com.br/", class: "btn-site" }
        ]
    },
    prefeitura: {
        title: "Minha Prefeitura",
        img: "statics/img/minha-prefeitura.jpg",
        description: "O sistema inteiro foi construído utilizando o Antigravity IDE do Google através de construção assistida por IA, com prompts cuidadosos focados em segurança, arquitetura limpa e código bem estruturado.\n\nA stack possui Frontend desenvolvido em Angular, Backend robusto com Spring Boot e Flyway (migrações de banco), Banco de Dados PostgreSQL e aplicativo mobile em Flutter.\n\nGrande parte do esforço esteve concentrado na infraestrutura e configuração da VPS Oracle Cloud para hospedagem do front, back e banco de dados, conteinerização completa dos ambientes com Docker e automação de atualizações contínuas via GitFlow.",
        stack: ["Angular", "Spring Boot", "PostgreSQL", "Flyway", "Flutter", "Docker", "Oracle Cloud", "GitFlow", "Google Antigravity"],
        links: [
            { text: "Visitar Website", url: "http://168.138.134.209/", class: "btn-site" }
        ]
    },
    simulados: {
        title: "Sistema de Simulados",
        img: "statics/img/simulados.png",
        description: "Aplicação completa (Web Full-Stack e Aplicativo Mobile Flutter) para criação, organização em pastas, acompanhamento estatístico e resolução de simulados para concursos, vestibulares e certificações profissionais (incluindo simulado preparatório para OutSystems O11).\n\nO ecossistema é composto por uma aplicação Web moderna em Next.js (App Router, Server Actions) com TypeScript, Tailwind CSS v4, Prisma ORM e PostgreSQL 17 em Docker, integrada a um aplicativo Mobile nativo em Flutter 3.44+ com persistência SQLite (sqflite) e arquitetura em camadas.\n\nPossui gerador e importador inteligente de questões integrado a LLMs (ChatGPT, Gemini e Claude) com prompts especializados, sanitização robusta contra falhas de escape de IA e processamento assíncrono em segundo plano.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma ORM", "PostgreSQL", "Flutter", "SQLite", "Docker", "Google Antigravity"],
        links: [
            { text: "Baixar APK (Android)", url: "https://github.com/Alvaro-Antonio/simulados/releases/download/v1.0.0/simulados-app-v1.0.0.apk", class: "btn-apk" },
            { text: "Ver Repositório", url: "https://github.com/Alvaro-Antonio/simulados", class: "btn-github", icon: "statics/img/icons/logotipo-do-github.png" }
        ]
    },
    newsbot: {
        title: "NewsBot (BotNoticias)",
        img: "statics/img/newsbot/tela-grande.jpg",
        description: "O objetivo da aplicação é deixar as pessoas envolvidas no chat, atualizadas sobre assuntos de tecnologia. As notícias atualmente, são extraídas do site do G1 (https://g1.globo.com/tecnologia/).",
        stack: ["Python", "BeautifulSoup", "Scrapy", "Automation", "Git"],
        links: [
            { text: "Ver Repositório", url: "https://github.com/Alvaro-Antonio/botNoticias", class: "btn-github", icon: "statics/img/icons/logotipo-do-github.png" },
            { text: "Ver G1 Tecnologia", url: "https://g1.globo.com/tecnologia/", class: "btn-site" }
        ]
    },
    productstore: {
        title: "Product Store",
        img: "statics/img/protuct-store/dashboard.png",
        description: "Sistema de gerenciamento e inventário de produtos construído em arquitetura moderna de microsserviços. Conta com backend de alta performance em NestJS, interface reativa e responsiva em Angular, rotas protegidas, validação rigorosa de payloads e banco relacional PostgreSQL.",
        stack: ["NestJS", "Angular", "TypeScript", "PostgreSQL", "Docker", "RxJS"],
        links: [
            { text: "Frontend GitHub", url: "https://github.com/Alvaro-Antonio/product-invetory-front", class: "btn-github", icon: "statics/img/icons/logotipo-do-github.png" },
            { text: "Backend GitHub", url: "https://github.com/Alvaro-Antonio/product-invetory-project", class: "btn-github", icon: "statics/img/icons/logotipo-do-github.png" }
        ]
    }
};

// Eventos do DOM (Menu Mobile & Modal de Projetos)
document.addEventListener("DOMContentLoaded", () => {
    // Menu Hambúrguer Mobile Toggle
    const navToggle = document.getElementById("navToggle");
    const navList = document.getElementById("navList");

    if (navToggle && navList) {
        navToggle.addEventListener("click", () => {
            const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", !isExpanded);
            navToggle.classList.toggle("active");
            navList.classList.toggle("active");
        });

        const navLinks = navList.querySelectorAll("a");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navToggle.classList.remove("active");
                navList.classList.remove("active");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", (e) => {
            if (!navToggle.contains(e.target) && !navList.contains(e.target)) {
                navToggle.classList.remove("active");
                navList.classList.remove("active");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Modal de Projetos
    const modalBackdrop = document.getElementById("projectModalBackdrop");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    const modalImg = document.getElementById("modalImg");
    const modalTitle = document.getElementById("modalTitle");
    const modalStack = document.getElementById("modalStack");
    const modalDescription = document.getElementById("modalDescription");
    const modalActions = document.getElementById("modalActions");

    const openModal = (projectId) => {
        const data = projectDetails[projectId];
        if (!data || !modalBackdrop) return;

        modalImg.src = data.img;
        modalImg.alt = `Imagem do projeto ${data.title}`;
        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;

        // Renderizar tags de tecnologias
        modalStack.innerHTML = data.stack
            .map(tech => `<span class="tech-pill">${tech}</span>`)
            .join("");

        // Renderizar botões de ação
        modalActions.innerHTML = data.links.map(link => {
            if (link.class.includes("btn-github")) {
                return `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn ${link.class} btn-sm">
                    <img src="${link.icon}" alt="GitHub">
                    ${link.text}
                </a>`;
            } else if (link.class.includes("btn-apk")) {
                return `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn ${link.class} btn-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    ${link.text}
                </a>`;
            } else {
                return `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn ${link.class} btn-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                    ${link.text}
                </a>`;
            }
        }).join("");

        modalBackdrop.classList.add("active");
        modalBackdrop.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove("active");
        modalBackdrop.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    // Ouvintes para botões 'Mais Detalhes'
    const modalTriggers = document.querySelectorAll(".btn-modal-trigger");
    modalTriggers.forEach(btn => {
        btn.addEventListener("click", () => {
            const projectId = btn.getAttribute("data-project");
            openModal(projectId);
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeModal);
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", (e) => {
            if (e.target === modalBackdrop) {
                closeModal();
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalBackdrop?.classList.contains("active")) {
            closeModal();
        }
    });
});