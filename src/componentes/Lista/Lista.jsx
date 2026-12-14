import { Boton } from "../Boton/Boton";

export default function Lista({ tareas = [] }) {
    console.log(" Lista:", tareas);
    return (
        <>
            <h3>Tareas</h3>
            {tareas.length === 0 ? (
                <p>No hay tareas todavía</p>
            ) : (
                tareas.map((item) => (
                    <article key={item.id}>
                        <h4>{item.tarea}</h4>
                        <p>{item.descripcion}</p>
                    </article>
                ))
            )}
        </>
    );
}
