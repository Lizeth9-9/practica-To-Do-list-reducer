import { UseListaTareas } from "../../reduces/todolist";
import { Form } from "../Form/Form";
import Lista from "../Lista/Lista";

export default function Grid() {
    //se llama aqui el hook que hicimos del todolist llamado UseListaTareas

    const { tareas, handleNewTarea, handleDeleteTarea, handleToogleTodo } =
        UseListaTareas();

    return (
        <>
            <h2>Lista de tareas</h2>
            <h3>Añadir tareas</h3>
            <Form handleNewTarea={handleNewTarea} />
            <Lista
                tareas={tareas}
                handleDeleteTarea={handleDeleteTarea}
                handleToogleTodo={handleToogleTodo}
            />
        </>
    );
}
