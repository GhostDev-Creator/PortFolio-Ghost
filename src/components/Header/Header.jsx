import LangSelector from "../LangSelector/LangSelector";
import styles from "./Header.module.css";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const TRANSLATIONS = {
    pt: {
        role: "Desenvolvedor Back-end",
        title: "Arquitetura de Sistemas",
        subtitle: "Engenharia Back-end",
        nav: [
            { name: "Início", link: "#home" },
            { name: "Habilidades", link: "#stack" },
            { name: "Sobre", link: "#about" },
            { name: "Projetos", link: "#projects" }
        ]
    },
    en: {
        role: "Back-end Developer",
        title: "System Architecture",
        subtitle: "Back-end Engineering",
        nav: [
            { name: "Home", link: "#home" },
            { name: "Skills", link: "#stack" },
            { name: "About", link: "#about" },
            { name: "Projects", link: "#projects" }
        ]
    },
    fr: {
        role: "Développeur Back-end",
        title: "Architecture de Systèmes",
        subtitle: "Génie Back-end",
        nav: [
            { name: "Accueil", link: "#home" },
            { name: "Compétences", link: "#stack" },
            { name: "À propos", link: "#about" },
            { name: "Projets", link: "#projects" }
        ]
    }
};

function Header({ lang, setLang }) {
    const t = TRANSLATIONS[lang];
    const elRef = useRef();

    useGSAP(() => {
        const tl = gsap.timeline({delay: 0.35, defaults: { ease: "power4.out" } });
        tl.from(`.${styles.label}`, {
            y: -20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2
        });

        tl.from(`.${styles.title}`, {
            y: 40,
            opacity: 0,
            duration: 1.2,
        }, "-=0.6");

        tl.from(`.${styles.gradientText}`, {
            scale: 0.9,
            filter: "blur(10px)",
            opacity: 0,
            duration: 1,
        }, "-=0.8");

    }, { scope: elRef, dependencies: [lang] });

    return (
        <section className={styles.headerContainer} id="home">
            <nav className={styles.nav}>
                <div className={styles.logoSquare}>
                    <img src="./src/assets/iconGhost.svg" alt="Icone Desenvolvedor" className={styles.logoSquare} />
                </div>
                <ul className={styles.menu}>
                    {t.nav.map((item, index) => (
                        <li key={index}>
                            <a href={item.link}>{item.name}</a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className={styles.hero} ref={elRef} key={lang}>
                <p className={styles.label}>{t.role}</p>
                <h1 className={styles.title}>
                    {t.title} <br />
                    <span className={styles.gradientText}>{t.subtitle}</span>
                </h1>
                <p className={styles.label}>{t.role}</p>
            </div>

            <LangSelector lang={lang} onChangeLang={setLang} />
        </section>
    );
}

export default Header;