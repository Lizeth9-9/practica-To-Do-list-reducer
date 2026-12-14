import { Boton } from "../Boton/Boton";

export default function Lista({ tareas }) {
    return (
        <>
            <h3>Tareas</h3>
            <article>
                {tareas.map((item) => (
                    <p>pççaqui estamos</p>
                ))}

                <Boton />
                <Boton />
            </article>
        </>
    );
}
