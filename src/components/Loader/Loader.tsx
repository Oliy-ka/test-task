import React from "react";
import styles from "./Loader.module.scss";

const defaultHeights = [15, 49, 89, 33, 49, 85, 81, 29, 15];

export default function LoadingWave({ heights = defaultHeights }) {
    return (
        <div className={styles.wrapper}  >
            <div className={styles.wave}>
                {heights.map((h, i) => (
                <div
                    key={i}
                    className={styles.bar}
                    style={{
                    "--h": `${h}px`,
                    "--delay": `${i * 0.1}s`,
                    } as React.CSSProperties}
                />
                ))}
            </div>
        </div>
    );
}
