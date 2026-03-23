import styles from "./Informations.module.css";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const INFO_TRANSLATIONS = {
    pt: {
        aboutTitle: "João Guilherme | GhostDev",
        aboutDesc: "Minha jornada no desenvolvimento é guiada pela busca por sistemas que não apenas funcionem, mas que sejam resilientes e fáceis de manter. Acredito que o back-end é o coração de qualquer aplicação; por isso, dedico meu tempo projetando arquiteturas que suportem regras de negócio complexas sem perder a performance. Meu objetivo é transformar requisitos técnicos em soluções escaláveis, mantendo uma ponte clara entre a eficiência do servidor e a experiência do usuário final.",
        passionTitle: "Engenharia de Software",
        passionDesc: "Foco na construção de APIs e serviços robustos. Aplico padrões de projeto para garantir que o código seja modular e preparado para o crescimento, tratando cada banco de dados como o ativo mais crítico do sistema.",
        eduTitle: "Experiência Científica",
        eduDesc: "Além da base técnica, trago o rigor da Iniciação Científica (PIBIC-EM/CNPq). Essa experiência me ensinou a analisar dados com precisão e a documentar processos de forma acadêmica e profissional.",
        globalTitle: "Mentalidade Global",
        globalDesc: "Vejo idiomas como ferramentas de engenharia. Estudo Inglês e Francês para acessar documentações na fonte e colaborar em ecossistemas internacionais onde a inovação acontece.",
        btnText: "Ver Detalhes"
    },
    en: {
        aboutTitle: "João Guilherme | GhostDev",
        aboutDesc: "My development journey is driven by the search for systems that don't just work, but are resilient and easy to maintain. I believe the back-end is the heart of any application; that's why I spend my time designing architectures that support complex business rules without losing performance. My goal is to transform technical requirements into scalable solutions, maintaining a clear bridge between server efficiency and the end-user experience.",
        passionTitle: "Software Engineering",
        passionDesc: "Focused on building robust APIs and services. I apply design patterns to ensure code is modular and growth-ready, treating every database as the most critical asset of the system.",
        eduTitle: "Scientific Background",
        eduDesc: "Beyond the technical foundation, I bring the rigor of Scientific Initiation (PIBIC-EM/CNPq). This taught me to analyze data precisely and document processes to academic and professional standards.",
        globalTitle: "Global Mindset",
        globalDesc: "I see languages as engineering tools. I study English and French to access documentation at the source and collaborate in international ecosystems where innovation happens.",
        btnText: "See Details"
    },
    fr: {
        aboutTitle: "João Guilherme | GhostDev",
        aboutDesc: "Mon parcours est guidé par la recherche de systèmes qui ne se contentent pas de fonctionner, mais qui sont résilients et faciles à maintenir. Je crois que le back-end est le cœur de toute application ; c'est pourquoi je consacre mon temps à concevoir des architectures capables de supporter des règles métier complexes sans perdre en performance. Mon objectif est de transformer les exigences techniques en solutions évolutives, tout en maintenant un pont clair entre l'efficacité du serveur et l'expérience utilisateur.",
        passionTitle: "Génie Logiciel",
        passionDesc: "Concentré sur la construction d'APIs et de services robustes. J'applique des modèles de conception pour garantir un code modulaire et prêt pour la croissance.",
        eduTitle: "Parcours Scientifique",
        eduDesc: "Au-delà de la base technique, j'apporte la rigueur de l'Initiation Scientifique (PIBIC-EM/CNPq). Cela m'a appris à analyser les données avec précision et à documenter les processus.",
        globalTitle: "Mentalité Globale",
        globalDesc: "Je vois les langues comme des outils d'ingénierie. J'étudie l'anglais et le français pour accéder aux documentations à la source et collaborer à l'international.",
        btnText: "Détails"
    }
};

gsap.registerPlugin(ScrollTrigger);

function Informations({ lang }) {
    const t = INFO_TRANSLATIONS[lang];

    const elRef = useRef();
    const tl = useRef();

    useGSAP(() => {
        tl.current = gsap.timeline({
            scrollTrigger: {
                trigger: `.${styles.introCard}`,
                scrub: 1.5,
                start: "top 90%",
                end: "top 20%",
            }
        })
            .fromTo(`.${styles.introCard}`, {
                opacity: 0,
                y: 100,
            }, {
                opacity: 1,
                y: 0,
                ease: "power2.out",
                stagger: 0.3
            })
            .fromTo(`.${styles.topRow}`, {
                opacity: 0,
                y: 100,
            }, {
                opacity: 1,
                y: 0,
                ease: "power2.out",
                stagger: 0.3
            })
            .fromTo(`.${styles.fullCard}`, {
                opacity: 0,
                y: 100,
            }, {
                opacity: 1,
                y: 0,
                ease: "power2.out",
                stagger: 0.3
            });

    }, { scope: elRef, dependencies: [lang] });

    return (
        <section className={styles.layoutCards} id="about" ref={elRef} key={lang}>
            <div className={styles.introCard}>
                <h2>{t.aboutTitle}</h2>
                <p>{t.aboutDesc}</p>
            </div>

            <div className={styles.topRow}>
                <div className={styles.card}>
                    <h3>{t.passionTitle}</h3>
                    <p>{t.passionDesc}</p>
                </div>
                <div className={styles.card}>
                    <h3>{t.eduTitle}</h3>
                    <p>{t.eduDesc}</p>
                </div>
            </div>

            <div className={styles.fullCard}>
                <h3>{t.globalTitle}</h3>
                <p>{t.globalDesc}</p>
            </div>
        </section>
    );
}

export default Informations;