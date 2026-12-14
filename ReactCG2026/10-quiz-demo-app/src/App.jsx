import Header from "./components/Header.jsx";
import Quiz from "./components/Quiz.jsx";
import "./App.css";

export const App = () => {
    return (
        <>
            <Header />
            <main>
                <Quiz />
            </main>
        </>
    );
};
