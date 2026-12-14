import "./App.css";
import { TodoListPage } from "./pages/TodoListPage";


function App() {
    return (
        <>
            <header>
                <p>Practica Ti Do Lits</p>
            </header>

            <main>
                <TodoListPage />
            </main>

            <footer>
                <p>Copyright © 2026 Team Two.</p>
            </footer>
        </>
    );
}

export default App;
