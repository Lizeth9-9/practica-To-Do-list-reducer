import { Boton } from "../Boton/Boton";

export default function Lista() {
    return (
        <>
            <h3>Tareas</h3>
            <article className={styles.cardTarea}>
                <p>Primera {/*input.tarea */}</p>

                <p className={styles.descripcion}>
                    Descripción: {/*input.description*/}
                </p>

                <Boton {/* pendiente */}/>
                <Boton {/* finalizar */}/>
            </article>
        </>
    );
}
