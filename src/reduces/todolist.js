import { useReducer } from "react";
import { useEffect } from "react";
import { todoReducer } from "./todoReducer";

const init = () => {
    return JSON.parse(localStorage.getItem('tareas')) || [];
};

export const useListaTareas = () => {
    const [tareas, dispatch] = useReducer(todoReducer, [], init);

    useEffect(() => {
        localStorage.setItem("tareas", JSON.stringify(tareas));
    }, [tareas]);

    const handleNewTarea = (newTarea) => {
        const action = {
            type: "add tarea",
            payload: newTarea,
        };

        dispatch(action);
    };
    const handleDeleteTarea = (id) => {
        const action = {
            type: "delete tarea",
            payload: id,
        };
        dispatch(action);
    };

    const handleToogleTarea = (id) => {
        const action = {
            type: "toogle tarea",
            payload: id,
        };
        dispatch(action);
    };

    return {
        tareas,
        handleNewTarea,
        handleDeleteTarea,
        handleToogleTarea,
    };
};
