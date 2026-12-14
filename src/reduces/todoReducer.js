export const todoReducer = (state, action) => {
    switch (action.type) {
        case "add tarea":
            return [...state, action.payload];

        case "delete tarea":
            return state.filter((tarea) => tarea.id !== action.payload);


            case "toogle tarea":
            return state.map((tarea) =>
                tarea.id === action.payload
                    ? { ...tarea, pendiente: !tarea.pendiente }
                    : tarea,
            );

        default:
            return state;
    }
};
