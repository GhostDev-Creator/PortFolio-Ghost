import styles from "./Projects.module.css";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const LISTA_PROJETOS = {
  pt: {
    sectionTitle: "Meus Projetos",
    viewBtn: "Ver Projeto",
    descLabel: "Sobre o Projeto",
    items: [
      {
        id: 1,
        title: "FluoritaTrack",
        desc: "Desenvolvi esta plataforma robusta e intuitiva para simplificar o gerenciamento de frequência escolar. Meu foco foi criar uma solução prática e visual que permite a educadores registrar, analisar e acompanhar a presença dos alunos de forma eficiente.",
        img: "./src/assets/FluoritaTrack.svg"
      },
      {
        id: 2,
        title: "Quiz Jumper",
        desc: "Criei este jogo de quiz interativo com temática do Super Mario para testar conhecimentos de forma divertida. Desenvolvi o projeto utilizando HTML, CSS e JavaScript puros (Vanilla JS), garantindo uma experiência leve, responsiva e focada na lógica de programação.",
        img: "./src/assets/QuizJumper.svg"
      },
      {
        id: 3,
        title: "Rosso Di Terra",
        desc: "Projetei e desenvolvi esta Landing Page fictícia para uma adega de vinhos vintage como atividade prática do meu curso técnico. O objetivo foi demonstrar minhas competências em desenvolvimento front-end, focando em UI/UX e design responsivo.",
        img: "./src/assets/RossoDiTerra.svg"
      },
      {
        id: 4,
        title: "Lumina",
        desc: "Desenvolvi o protótipo deste aplicativo mobile utilizando React Native e Expo Router para controle de dispositivos IoT. Este projeto foi um exercício prático focado em design de UX/UI para automação residencial (luzes, clima, segurança e energia).",
        img: "./src/assets/Lumina.svg"
      }
    ]
  },
  en: {
    sectionTitle: "My Projects",
    viewBtn: "View Project",
    descLabel: "About Project",
    items: [
      {
        id: 1,
        title: "FluoritaTrack",
        desc: "I developed this robust and intuitive platform to simplify school attendance management. My focus was on creating a practical and visual solution that allows educators to register, analyze, and track student presence efficiently.",
        img: "./src/assets/FluoritaTrack.svg"
      },
      {
        id: 2,
        title: "Quiz Jumper",
        desc: "I created this interactive Super Mario-themed quiz game to test knowledge in a fun way. I developed the project using pure HTML, CSS, and pure JavaScript (Vanilla JS), ensuring a lightweight, responsive experience focused on programming logic.",
        img: "./src/assets/QuizJumper.svg"
      },
      {
        id: 3,
        title: "Rosso Di Terra",
        desc: "I designed and developed this fictional Landing Page for a vintage winery as a practical activity for my technical course. The goal was to demonstrate my skills in front-end development, focusing on UI/UX and responsive design.",
        img: "./src/assets/RossoDiTerra.svg"
      },
      {
        id: 4,
        title: "Lumina",
        desc: "I developed the prototype for this mobile application using React Native and Expo Router for IoT device control. This project was a practical exercise focused on UX/UI design for home automation (lights, climate, security, and energy).",
        img: "./src/assets/Lumina.svg"
      }
    ]
  },
  fr: {
    sectionTitle: "Mes Projets",
    viewBtn: "Voir le Projet",
    descLabel: "À propos du Projet",
    items: [
      {
        id: 1,
        title: "FluoritaTrack",
        desc: "J'ai développé cette plateforme robuste et intuitive pour simplifier la gestion des présences scolaires. Mon objectif était de créer uma solution pratique et visuelle permettant aux éducateurs d'enregistrer, d'analyser et de suivre l'assiduité des élèves de manière efficace.",
        img: "./src/assets/FluoritaTrack.svg"
      },
      {
        id: 2,
        title: "Quiz Jumper",
        desc: "J'ai créé ce jeu de quiz interactif sur le thème de Super Mario para tester les connaissances de façon ludique. J'ai développé le projet en utilisant HTML, CSS e JavaScript purs (Vanilla JS), garantissant uma expérience légère, réactive et centrée sur la logique de programmation.",
        img: "./src/assets/QuizJumper.svg"
      },
      {
        id: 3,
        title: "Rosso Di Terra",
        desc: "J'ai conçu et développé cette Landing Page fictive pour um domaine viticole vintage comme activité pratique de mon cours technique. L'objectif était de démontrer mes compétences em développement front-end, em me concentrant sur l'UI/UX e le design réactif.",
        img: "./src/assets/RossoDiTerra.svg"
      },
      {
        id: 4,
        title: "Lumina",
        desc: "J'ai développé le prototype de cette application mobile em utilisant React Native e Expo Router pour le contrôle des appareils IoT. Ce projet était um exercice pratique centré sur le design UX/UI pour la domotique (lumières, climat, sécurité e énergie).",
        img: "./src/assets/Lumina.svg"
      }
    ]
  }
};

gsap.registerPlugin(ScrollTrigger);

function Projects({ lang }) {
  const t = LISTA_PROJETOS[lang];
  const elRef = useRef();
  const tl = useRef();

  useGSAP(() => {
    tl.current = gsap.timeline({
      scrollTrigger: {
        trigger: `.${styles.projectCard}`,
        scrub: 1.5,
        start: "top 90%",
        end: "top 20%",
      }
    })
      .fromTo(`.${styles.projectCard}`, {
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
    <section className={styles.container} id="projects" ref={elRef}>
      <h2 className={styles.sectionTitle}>{t.sectionTitle}</h2>
      <div className={styles.projectsList} key={lang}>
        {t.items.map((proj) => (
          <div key={proj.id} className={styles.projectCard}>
            <div className={styles.inforText}>
              <h3>{proj.title}</h3>
              <p className={styles.descTitle}>{t.descLabel}</p>
              <p className={styles.desc}>{proj.desc}</p>
              <button className={styles.btn}>{t.viewBtn}</button>
            </div>
            <div className={styles.visual}>
              <img
                src={proj.img}
                alt={proj.title}
                className={styles.projectImage}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;