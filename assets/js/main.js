/*==================================================
    Hora do QA
    main.js
    PARTE 1/3
===================================================*/

/*=========================
    HEADER SCROLL
=========================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(3,7,18,.92)";
        header.style.boxShadow = "0 15px 35px rgba(0,0,0,.35)";
        header.style.padding = "0";

    } else {

        header.style.background = "rgba(3,7,18,.65)";
        header.style.boxShadow = "none";

    }

});

/*=========================
    SCROLL SUAVE
=========================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*=========================
    BOTÃO TOPO
=========================*/

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.classList.add("top-button");

document.body.appendChild(topButton);

Object.assign(topButton.style, {

    position: "fixed",
    right: "25px",
    bottom: "25px",
    width: "55px",
    height: "55px",
    border: "none",
    borderRadius: "50%",
    background: "#2563EB",
    color: "#fff",
    cursor: "pointer",
    fontSize: "22px",
    display: "none",
    zIndex: "9999",
    boxShadow: "0 10px 30px rgba(37,99,235,.45)",
    transition: ".3s"

});

window.addEventListener("scroll", () => {

    if (window.scrollY > 600) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/*=========================
    MENU ATIVO
=========================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (scrollY >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (current && link.getAttribute("href").includes(current)) {

            link.classList.add("active");

        }

    });

});

/*=========================
    ANIMAÇÃO AO SCROLL
=========================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:.15

});

document.querySelectorAll(".card,.stat,.feature-box,.cta,.logos a")
.forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

/*==================================================
    Hora do QA
    main.js
    PARTE 2/3
===================================================*/

/*=========================
    CONTADORES
=========================*/

const counters = document.querySelectorAll(".stat h2");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const text = counter.innerText.trim();

        let target = 0;
        let prefix = "";
        let suffix = "";

        if (text.includes("+")) {

            prefix = "+";
            target = parseInt(text.replace(/\D/g, ""));

        }

        else if (text.includes("%")) {

            suffix = "%";
            target = parseInt(text);

        }

        else if (text === "∞") {

            return;

        }

        let current = 0;

        const increment = Math.ceil(target / 80);

        const timer = setInterval(() => {

            current += increment;

            if (current >= target) {

                current = target;

                clearInterval(timer);

            }

            counter.innerText = prefix + current + suffix;

        }, 25);

        counterObserver.unobserve(counter);

    });

}, {

    threshold: .5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/*=========================
    EFEITO 3D NOS CARDS
=========================*/

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -(y - centerY) / 18;
        const rotateY = (x - centerX) / 18;

        card.style.transform = `

            perspective(900px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)

        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});

/*=========================
    PARALLAX HERO
=========================*/

const heroImage = document.querySelector(".hero-image img");

window.addEventListener("scroll", () => {

    if (!heroImage) return;

    const offset = window.scrollY * 0.18;

    heroImage.style.transform = `translateY(${offset}px)`;

});

/*=========================
    GLOW DO MOUSE
=========================*/

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `

        radial-gradient(

            circle at ${x}px ${y}px,

            rgba(37,99,235,.25),

            rgba(255,255,255,.05) 45%

        )

        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "rgba(255,255,255,.05)";

    });

});

/*=========================
    EFEITO DIGITAÇÃO
=========================*/

const title = document.querySelector(".hero h1");

if (title) {

    const originalHTML = title.innerHTML;

    const plainText = title.textContent;

    title.innerHTML = "";

    let i = 0;

    function typeWriter() {

        if (i < plainText.length) {

            title.textContent += plainText.charAt(i);

            i++;

            setTimeout(typeWriter, 35);

        } else {

            title.innerHTML = originalHTML;
        }

    }

    setTimeout(typeWriter, 600);

}

/*=========================
    HOVER BOTÕES
=========================*/

document.querySelectorAll(".btn-primary").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-4px) scale(1.03)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "";

    });

});

/*=========================
    ANIMAÇÃO DAS LOGOS
=========================*/

document.querySelectorAll(".logos img").forEach((logo, index) => {

    logo.style.animation = `logoFloat 3s ease-in-out ${index * .2}s infinite`;

});

const style = document.createElement("style");

style.innerHTML = `

@keyframes logoFloat{

0%{
transform:translateY(0px);
}

50%{
transform:translateY(-8px);
}

100%{
transform:translateY(0px);
}

}

`;

document.head.appendChild(style);

/*==================================================
    Hora do QA
    main.js
    PARTE 3/3
===================================================*/

/*=========================
    MENU MOBILE
=========================*/

const nav = document.querySelector("nav");

const menuButton = document.createElement("button");

menuButton.innerHTML = '<i class="fas fa-bars"></i>';

menuButton.className = "menu-toggle";

document.querySelector(".header .container").appendChild(menuButton);

menuButton.addEventListener("click", () => {

    nav.classList.toggle("open");

    menuButton.classList.toggle("active");

});

/*=========================
    FECHAR MENU AO CLICAR
=========================*/

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton.classList.remove("active");

    });

});

/*=========================
    BARRA DE PROGRESSO
=========================*/

const progress = document.createElement("div");

progress.className = "progress-bar";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progressWidth =
        (window.pageYOffset / totalHeight) * 100;

    progress.style.width = progressWidth + "%";

});

/*=========================
    CURSOR GLOW
=========================*/

const cursor = document.createElement("div");

cursor.className = "cursor-glow";

document.body.appendChild(cursor);

document.addEventListener("mousemove", e => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

/*=========================
    PRELOADER
=========================*/

const loader = document.createElement("div");

loader.className = "loader";

loader.innerHTML = `

<div class="loader-content">

    <div class="loader-circle"></div>

    <h2>Hora do QA</h2>

</div>

`;

document.body.prepend(loader);

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.remove();

        }, 600);

    }, 800);

});

/*=========================
    EFEITO NAS IMAGENS
=========================*/

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.filter =
            "brightness(1.1) saturate(1.2)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.filter = "";

    });

});

/*=========================
    REVELAR ELEMENTOS
=========================*/

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {

    threshold: .15

});

document.querySelectorAll("section").forEach(section => {

    revealObserver.observe(section);

});

/*=========================
    ANIMAÇÃO NOS BOTÕES
=========================*/

document.querySelectorAll(".btn-primary").forEach(btn => {

    btn.addEventListener("mousemove", e => {

        const rect = btn.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        btn.style.background = `

        radial-gradient(circle at ${x}px ${y}px,

        #38BDF8,

        #2563EB 65%)

        `;

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.background =
            "linear-gradient(90deg,#2563EB,#06B6D4)";

    });

});

/*=========================
    EFEITO NAS LOGOS
=========================*/

document.querySelectorAll(".logos a").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.animate([

            {

                transform:"translateY(0)"

            },

            {

                transform:"translateY(-8px)"

            }

        ],{

            duration:250,

            fill:"forwards"

        });

    });

});

/*=========================
    ANO AUTOMÁTICO
=========================*/

const copyright =
document.querySelector(".copyright");

if(copyright){

    copyright.innerHTML =

    `© ${new Date().getFullYear()} Hora do QA • Todos os direitos reservados.`;

}

/*=========================
    ATALHO DE TECLADO
=========================*/

document.addEventListener("keydown",e=>{

    if(e.key==="Home"){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

});

/*=========================
    MENSAGEM CONSOLE
=========================*/

console.clear();

console.log(

"%cHora do QA",

"font-size:32px;font-weight:bold;color:#38BDF8"

);

console.log(

"%cPortal de Quality Assurance",

"font-size:14px;color:#CBD5E1"

);

console.log(

"%chttps://www.horadoqa.com.br",

"font-size:13px;color:#22C55E"

);

document.addEventListener("DOMContentLoaded", function(){


    const currentPage = window.location.pathname.split("/").pop();


    const links = document.querySelectorAll("nav a");


    links.forEach(link => {


        const linkPage = link
            .getAttribute("href")
            .split("/")
            .pop();


        if(currentPage === linkPage){

            link.classList.add("active");

        }


    });


});