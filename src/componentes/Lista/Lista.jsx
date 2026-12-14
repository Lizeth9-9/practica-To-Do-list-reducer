import { Boton } from "../Boton/Boton";

export default function Lista({ tareas = [] }) {
    return (
        <>
            <h3>Tareas</h3>

            {tareas.map((item) => (
                <article key={item.id}>
                    <h4>{item.tarea}</h4>
                    <p>{item.descripcion}</p>

                    <Boton />
                    <Boton />
                </article>
            ))}
        </>
    );
}
