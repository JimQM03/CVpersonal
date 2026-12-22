const datos = {
    es: {
        navPerfil: "Perfil",
        navHabilidades: "Habilidades",
        navExperiencia: "Experiencia",
        navProyectos: "Proyectos",
        navEducacion: "Educación",
        btnDescargar: '<i class="fa-solid fa-file-arrow-down"></i> PDF',
        verPdf: "CV en PDF",
        titular: "Desarrollador Back-End Junior",
        secPerfil: "Perfil Profesional",
        textoPerfil:
            "Estudiante de 7.º semestre de Ingeniería de Software con enfoque en desarrollo Back-End con Java, Python, Node.js, bases de datos SQL y despliegue de soluciones en la nube. Experiencia en el desarrollo de una plataforma SaaS para la gestión de inventario, ventas y cartera. Aprendiz constante y proactivo, con disposición para aprender nuevas tecnologías y entender el porqué de las cosas. Busco una oportunidad como trainee o desarrollador junior para seguir formándome, aportar código limpio y resolver problemas en equipo.",
        secHabilidades: "Habilidades Técnicas y Digitales",
        habilidades: [
            { titulo: "Lenguajes y entornos", items: "Java, Python, Node.js, SQL, JavaScript, HTML, CSS" },
            { titulo: "Back-End y nube", items: "Desarrollo Back-End, bases de datos SQL (MySQL, PostgreSQL, Turso/SQLite), despliegue en Vercel y Render" },
            { titulo: "Desarrollo asistido por IA", items: "Experiencia en el entorno de desarrollo de Claude, Git y GitHub" },
            { titulo: "Marketing digital", items: "Creación y gestión de campañas en Meta Ads, TikTok Ads y Google Ads" },
            { titulo: "E-commerce y ventas", items: "Landing pages de venta para dropshipping en Dropi y Shein; manejo de ofertas similares" }
        ],
        secExperiencia: "Experiencia",
        expCargo: "Consultor de Soluciones SaaS",
        expFecha: "Febrero 2025 – Actualidad",
        expLogros: [
            "Diseñé y desarrollé de forma integral una plataforma SaaS para optimizar la operación de la empresa: inventario, histórico de ventas y cartera.",
            "Implementé un modelo de gestión financiera orientado a ahorrar el 5% de las ganancias netas de la compañía.",
            "Creé e integré un módulo de puntuación de proveedores para evaluar su cumplimiento y relación calidad-precio.",
            "Brindo mantenimiento preventivo y correctivo, y acompaño estratégicamente a los propietarios para asegurar la correcta operación del sistema."
        ],
        refLabel: "Referencia laboral:",
        secProyectos: "Proyectos Destacados",
        filTodos: "Todos",
        filBackend: "Back-End & BD",
        filSaas: "SaaS / Web",
        verCodigo: "Ver Proyecto",
        secEducacion: "Educación",
        edu1Titulo: "Ingeniería de Software",
        edu1Fecha: "Enero 2024 – Actualidad · 7.º semestre, en curso",
        edu2Titulo: "Educación Secundaria",
        edu2Sub: "Instituto Tecnológico de Occidente · Graduado con honores",
        edu2Fecha: "Enero 2018 – Noviembre 2023",
        secIdiomas: "Idiomas",
        textoIdiomas: "<strong>Español:</strong> Nativo &nbsp;|&nbsp; <strong>Inglés:</strong> B1 (Intermedio) &nbsp;|&nbsp; <strong>Japonés:</strong> A2 (Básico)"
    },
    en: {
        navPerfil: "Profile",
        navHabilidades: "Skills",
        navExperiencia: "Experience",
        navProyectos: "Projects",
        navEducacion: "Education",
        btnDescargar: '<i class="fa-solid fa-file-arrow-down"></i> PDF',
        verPdf: "PDF Resume",
        titular: "Junior Back-End Developer",
        secPerfil: "Professional Summary",
        textoPerfil:
            "7th-semester Software Engineering student focused on Back-End development with Java, Python, Node.js, SQL databases, and cloud deployment. Experienced in building a SaaS platform for inventory, sales, and accounts receivable management. Constant and proactive learner eager to pick up new technologies and understand how things work under the hood. Seeking a trainee or junior developer opportunity to keep growing, write clean code, and solve problems collaboratively.",
        secHabilidades: "Technical & Digital Skills",
        habilidades: [
            { titulo: "Languages & runtimes", items: "Java, Python, Node.js, SQL, JavaScript, HTML, CSS" },
            { titulo: "Back-End & cloud", items: "Back-End development, SQL databases (MySQL, PostgreSQL, Turso/SQLite), cloud deployment (Vercel, Render)" },
            { titulo: "AI-assisted development", items: "Experience working in Claude's development environment, Git, and GitHub" },
            { titulo: "Digital marketing", items: "Campaign creation and management on Meta Ads, TikTok Ads, and Google Ads" },
            { titulo: "E-commerce & sales", items: "Sales landing pages for dropshipping on Dropi and Shein; similar offer management" }
        ],
        secExperiencia: "Experience",
        expCargo: "SaaS Solutions Consultant",
        expFecha: "February 2025 – Present",
        expLogros: [
            "Designed and developed an end-to-end SaaS platform to optimize company operations: inventory, sales history, and accounts receivable.",
            "Implemented a financial management model aimed at saving 5% of the company's net profits.",
            "Built and integrated a supplier scoring module to evaluate reliability and price-to-quality ratio.",
            "Provide preventive and corrective maintenance along with strategic guidance to the owners to ensure smooth system operation."
        ],
        refLabel: "Work reference:",
        secProyectos: "Featured Projects",
        filTodos: "All",
        filBackend: "Back-End & DB",
        filSaas: "SaaS / Web",
        verCodigo: "View Project",
        secEducacion: "Education",
        edu1Titulo: "Software Engineering",
        edu1Fecha: "January 2024 – Present · 7th semester, in progress",
        edu2Titulo: "High School Diploma",
        edu2Sub: "Instituto Tecnológico de Occidente · Graduated with honors",
        edu2Fecha: "January 2018 – November 2023",
        secIdiomas: "Languages",
        textoIdiomas: "<strong>Spanish:</strong> Native &nbsp;|&nbsp; <strong>English:</strong> B1 (Intermediate) &nbsp;|&nbsp; <strong>Japanese:</strong> A2 (Basic)"
    }
};

const proyectos = [
    {
        categoria: "backend",
        imagen: "img/GestionG.png",
        tituloEs: "GestiónG — Control Financiero",
        tituloEn: "GestiónG — Financial Manager",
        descEs: "Sistema web de registro de ingresos y gastos con autenticación, base de datos PostgreSQL en la nube y despliegue en Render.",
        descEn: "Web app for income and expense tracking featuring authentication, cloud PostgreSQL database, and Render deployment.",
        tools: ["PostgreSQL", "Render", "Python", "Git/GitHub"],
        link: "https://jimqm03.github.io/GestionGVisual/"
    },
    {
        categoria: "saas",
        imagen: "img/Ferreteria.png",
        tituloEs: "FerreControl / Stockly — Gestión e Inventario",
        tituloEn: "FerreControl / Stockly — Inventory SaaS",
        descEs: "Plataforma web de inventario, precios, facturación y proveedores con protección SQLi/XSS, hashing de credenciales, Turso (SQLite) y despliegue en Vercel.",
        descEn: "Web inventory, pricing, billing, and supplier platform with SQLi/XSS protection, credential hashing, Turso (SQLite), and Vercel deployment.",
        tools: ["Turso / SQLite", "Vercel", "Security", "Node.js"],
        link: "https://jimqm03.github.io/StocklyVisual/"
    }
];

let idiomaActual = "es";
let filtroActual = "todos";

function renderContenido() {
    const t = datos[idiomaActual];
    document.documentElement.lang = idiomaActual;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) el.innerHTML = t[key];
    });

    const habEl = document.getElementById("contenedorHabilidades");
    habEl.innerHTML = t.habilidades
        .map((g) => `<div class="hab-grupo"><h3>${g.titulo}</h3><p>${g.items}</p></div>`)
        .join("");

    const expEl = document.getElementById("listaExp");
    expEl.innerHTML = t.expLogros.map((item) => `<li>${item}</li>`).join("");

    renderProyectos();
}

function renderProyectos() {
    const t = datos[idiomaActual];
    const cont = document.getElementById("contenedorProyectos");
    const filtrados =
        filtroActual === "todos"
            ? proyectos
            : proyectos.filter((p) => p.categoria === filtroActual);

    cont.innerHTML = filtrados
        .map(
            (p) => `
        <article class="proyecto-card">
            <div class="proyecto-img-wrap">
                <img src="${p.imagen}" alt="${idiomaActual === "es" ? p.tituloEs : p.tituloEn}" loading="lazy">
            </div>
            <div class="proyecto-body">
                <h3>${idiomaActual === "es" ? p.tituloEs : p.tituloEn}</h3>
                <p>${idiomaActual === "es" ? p.descEs : p.descEn}</p>
                <div class="proyecto-tools">
                    ${p.tools.map((tool) => `<span class="tool-badge">${tool}</span>`).join("")}
                </div>
                <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn-proyecto">
                    <i class="fa-brands fa-github"></i> ${t.verCodigo}
                </a>
            </div>
        </article>`
        )
        .join("");
}

// Toggle de idioma
document.getElementById("btnIdioma").addEventListener("click", () => {
    idiomaActual = idiomaActual === "es" ? "en" : "es";
    document.getElementById("labelIdioma").textContent = idiomaActual === "es" ? "EN" : "ES";
    renderContenido();
});

// Toggle de tema con persistencia
const temaGuardado = localStorage.getItem("tema");
if (temaGuardado === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    document.getElementById("iconTema").className = "fa-solid fa-sun";
}

document.getElementById("btnTema").addEventListener("click", () => {
    const esOscuro = document.documentElement.getAttribute("data-theme") === "dark";
    if (esOscuro) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("tema", "light");
        document.getElementById("iconTema").className = "fa-solid fa-moon";
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("tema", "dark");
        document.getElementById("iconTema").className = "fa-solid fa-sun";
    }
});

// Filtros de proyectos
document.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filtro-btn").forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");
        filtroActual = btn.getAttribute("data-filtro");
        renderProyectos();
    });
});

// Render inicial
renderContenido();
