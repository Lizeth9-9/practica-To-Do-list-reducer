
import styles from "./Form.module.css";

export const Form = ({ handleNewTarea }) => {

    const handleSubmit = (ev) => {
        console.log("entra")
        ev.preventDefault();
        const valorTarea = ev.target.tarea.value.trim().toUpperCase();
        const valorDescripcion = ev.target.descripcion.value
            .trim()
            .toUpperCase();

        if (!valorTarea) return;
 
        const newTarea = {
            id: Date.now(),
            tarea: valorTarea,
            descripcion: valorDescripcion,
            pendiente: false,
            date: new Date().toLocaleDateString(),
        };

        handleNewTarea(newTarea);
        ev.target.reset();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="tarea"
                placeholder="Buscar tarea"
                className={styles.inputTarea}
            />
            <textarea
                name="descripcion"
                id="descripcion"
                placeholder="descripcion"
                className={styles.inputDescripcion}
            ></textarea>
            <button type="submit" className={styles.botonSubmit} >
                Añadir
            </button>
        </form>
    );
};
