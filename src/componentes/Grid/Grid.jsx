import { useListaTareas } from "../../reduces/todolist";
import { Form } from "../Form/Form";
import Lista from "../Lista/Lista";
import styles from './Grid.module.css'

export default function Grid() {
    //se llama aqui el hook que hicimos del todolist llamado UseListaTareas

    const { tareas, handleNewTarea, handleDeleteTarea, handleToogleTarea} =
        useListaTareas();
        console.log("Tareas en Grid:", tareas);

    return (
        <>
            <div className={styles.contenedor}>
                <h2>Lista de tareas</h2>
                <h3>Añadir tareas</h3>
                <Form handleNewTarea={handleNewTarea} />
                <Lista 
                tareas={tareas}
                handleDeleteTarea={handleDeleteTarea}
                handleToogleTarea={handleToogleTarea}
                />
            </div>
        </>
    );
}
