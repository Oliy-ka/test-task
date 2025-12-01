import styles from "./GlassEffect.module.scss"

export default function GlassEffect() {
    return (
        <>
            <div className={styles.container}>
                <p className={styles.text}>TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST</p>
                <div className={styles.box}>
                    <svg width="14" height="15">
                        <use href="/public/logo.svg"/>
                    </svg>
                    <svg width="128" height="11">
                        <use href="/public/title.svg" />
                    </svg>
                </div>
            </div>
        </>
    )
}