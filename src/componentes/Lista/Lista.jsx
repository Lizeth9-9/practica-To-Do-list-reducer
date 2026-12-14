import styles from "./Lista.module.css";

export default function Lista({ tareas = [] }) {
    console.log(" Lista:", tareas);
    return (
        <>
            <h3 className={styles.tareas}>Tareas</h3>
            {tareas.length === 0 ? (
                <p className={styles.subtitulo}>No hay tareas todavía</p>
            ) : (
                tareas.map((item) => (
                    <article key={item.id}  className={styles.article}>
                        <h4 className={styles.tareaArticle}>{item.tarea}</h4>
                        <p className={styles.descripcionArticle} >{item.descripcion}</p>
                    </article>
                ))
            )}
        </>
    );
}
