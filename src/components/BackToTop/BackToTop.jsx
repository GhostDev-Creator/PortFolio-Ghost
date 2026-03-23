import styles from './BackToTop.module.css';

const titleBtn = {
        pt: { btn: "Voltar ao topo" },
        en: { btn: "Return to top" },
        fr: { btn: "Revenir en haut" },
    };

function BackToTop({ lang }) {
    const t = titleBtn[lang];
    function backToTop() {
        document.body.scrollIntoView();
    }
    return (
        <button className={styles.backToTop} onClick={backToTop}>{t.btn}</button>
    );
}

export default BackToTop;