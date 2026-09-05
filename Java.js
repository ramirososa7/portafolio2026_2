const textos ={
    es: {
        inicio:"Inicio",
        exper:"Experiencia",
        proy:"Proyectos",
        titulo: "Desarrollador en formacion",
        descripcion:"Estudiante de Analista de Sistemas | HTML, CSS, JavaScript, Python, SQL, React-Native, GIT y GitHub",
        descarga:"Descargar CV",
        exp:"Experiencia Laboral",
        tiempo1:"2020",
        busqueda1:"Loneria y Tapiceria 'El Guty' ",
        actualmente1:"Ayudante",
        tiempo2:"Agosto 2022-Julio 2023",
        busqueda2:"Carniceria y Chancheria 'La Barraca' ",
        actualmente2:"Limpieza y Producción",
        tiempo3:"Agosto 2023-Abril 2025",
        busqueda3:"P&M Distribuidora",
        actualmente3:"Gestión de ventas y distribución de productos",
        tiempo4:"Abril 2025-Actualidad",
        busqueda4:"A&M Distribuidora",
        actualmente4:"Gestión de ventas y distribución de productos (Emprendimiento propio)",
        proyectos:"Proyectos Personales",
        portfolio:"Portfolio Digital",
        descripciontrabajo:"Portfolio web responsive para mostrar mis proyectos y habilidades como desarrollador en formación",
        paginaBoca:"Pagina web Boca Juniors",
        descripcionPaginaBoca:"Proyecto Escolar. Réplica de la pagina web oficial de Boca Juniors.",
        codigo:"Código",
        footer:"\u00A9 2026 Ramiro Sosa -Todos los derechos reservados",
        bachiller:"Bachiller en Comunicaciones",
        intech:"2022-Actualidad",
        tecnicatura:"Tecnicatura en Analista de Sistemas",
        skills:"Habilidades",
        estudios:"Estudios",
        tooltip_es:"Español",
        tooltip_en:"Ingles"
    },
    en: {
        inicio:"Home",
        exper:"Experience",
        proy:"Projects",
        titulo:"Junior Developer",
        descripcion:"Systems Analyst Student | HTML, CSS, JavaScript, Python, SQL, React-Native, GIT y GitHub",
        descarga:"Download CV",
        exp:"Work Experience",
        tiempo1:"2020",
        busqueda1:"Canvas and Upholstery 'El Guty' ",
        actualmente1:"Assistant",
        tiempo2:"August 2022-July 2023",
        busqueda2:"Butcher Shop and Pork Specialty Shop 'La Barraca' ",
        actualmente2:"Cleaning and Production",
        tiempo3:"August 2023-April 2025",
        busqueda3: "P&M Distributor",
        actualmente3:"Sales and product distribution management",
        tiempo4:"April 2025-Present",
        busqueda4: "A&M Distributor",
        actualmente4:"Sales and product distribution management (Self-employment)",
        proyectos:"Personal Projects",
        portfolio:"Digital Portfolio",
        descripciontrabajo:"Responsive web portfolio to showcase my projects and skills as a developer in training",
        paginaBoca:"Boca Juniors website",
        descripcionPaginaBoca:"School Project. Replica of the official Boca Juniors website.",
        codigo:"Code",
        footer:"\u00A9 2026 Ramiro Sosa - All rights reserved",
        bachiller:"Bachelor in Communications",
        intech:"2022-Present",
        tecnicatura:"Technical degree in Systems Analysis",
        skills:"Skills",
        estudios:"Studies",
        tooltip_es:"Spanish",
        tooltip_en:"English"
    }
};

function cambiarIdioma(idioma){
    const elementos = document.querySelectorAll("[data-key]");
    elementos.forEach(button => {
        const key = button.getAttribute("data-key");
        button.textContent = textos[idioma][key];
    });
      const tooltips = document.querySelectorAll("[data-tooltip]");
    tooltips.forEach(el => {
        const key = el.getAttribute("data-tooltip");
        el.setAttribute("title", textos[idioma][key]);
    });
}
