import styles from './Boton.module.css'


export const Boton = ({ newTarea, handleDeleteTarea, handleToogleTarea, }) => {
    return (
        <>
            <button className={`${styles.botonLista} ${newTarea.pendiente ? styles.botonResuelto : styles.botonPendiente}`}
            onClick= {() => handleToogleTarea(newTarea.id)}>
                {newTarea.pendiente ? "Pendiente" : "Resuelto"}
            </button>
             <button className={styles.botonLista} onClick={() => handleDeleteTarea(newTarea.id)}>
                Eliminar
            </button>
        </>
    )
}