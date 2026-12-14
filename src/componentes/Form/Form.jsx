import { UseListaTareas } from "../../reduces/todolist";
import { Boton } from "../Boton/Boton";
import styles from "./Form.module.css";

export const Form = () => {
    const { handleNewTarea } = UseListaTareas();

    const handleSubmit = (ev) => {
        console.log(ev);
        ev.preventDefault();
        const valorTarea = ev.target.tarea.value.trim().toUpperCase();
        console.log(valorTarea);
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
        <form action="" onSubmit={handleSubmit}>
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
            <Boton />
        </form>
    );
};
