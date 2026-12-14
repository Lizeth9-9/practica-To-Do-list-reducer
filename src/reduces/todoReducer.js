export const todoReducer = (state, action) => {
    switch (action.type) {
        case "[tareas] add tarea":
            return [...state, action.payload];

        case "[tareas] delete tarea":
            return state.filter((tarea) => tarea.id !== action.payload);

        case "[tareas] toogle tarea":
            return state.map((tarea) => console.log(tarea));

        default:
            return state;
    }
};
