export const Form = () => {
    return (
        <form action="" onSubmit={handleSubmit} className={styles.formulario}>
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
            ></textarea>
            <Boton />
        </form>
    );
};
