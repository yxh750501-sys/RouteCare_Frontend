import { useState } from "react";
import "./App.css";

function App() {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount((prev) => prev + 1);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-6">CareRoute Frontend</h1>

            <div className="bg-slate-800 p-8 rounded-2xl shadow-xl text-center">
                <p className="mb-4 text-slate-300">Tailwind CSS 세팅 완료 🎉</p>

                <button
                    type="button"
                    onClick={handleClick}
                    className="px-6 py-2 bg-indigo-500 rounded-xl font-semibold hover:bg-indigo-400 transition"
                >
                    count is {count}
                </button>
            </div>
        </div>
    );
}

export default App;