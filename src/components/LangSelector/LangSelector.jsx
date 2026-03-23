import styles from './LangSelector.module.css';

function LangSelector({ lang, onChangeLang }) {
    const options = [
        { id: 'pt', label: 'PT' },
        { id: 'en', label: 'EN' },
        { id: 'fr', label: 'FR' },
    ];

    return (
        <div className={styles.toggleContainer}>
            <div className={`${styles.slider} ${styles[lang]}`} />

            {options.map((opt) => (
                <button
                    key={opt.id}
                    type="button"
                    className={`${styles.optionBtn} ${lang === opt.id ? styles.active : ''}`}
                    onClick={() => onChangeLang(opt.id)}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    );
}

export default LangSelector;