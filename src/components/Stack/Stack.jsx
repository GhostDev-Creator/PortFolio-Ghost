import styles from "./Stack.module.css";
import BackToTop from "../BackToTop/BackToTop";

function Stack({ lang }) {
    const sectTitle = {
        pt: { title: "Minha Habilidades" },
        en: { title: "My Skills" },
        fr: { title: "Ma Compétences" },
    };

    const icons = [
        { name: "Java", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
        { name: "MySQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
        { name: "React JS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
        { name: "JavaScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
        { name: "HTML", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
        { name: "CSS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
    ];

    const t = sectTitle[lang];

    return (
        <section className={styles.container} id="stack">
            <h2 className={styles.sectionTitle}>{t.title}</h2>
            <div className={styles.grid}>
                {icons.map((icon, index) => (
                    <div key={index} className={styles.cardTech} data-name={icon.name}>
                        <img src={icon.url} alt={icon.name} className={styles.iconImg} />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Stack;