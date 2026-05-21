import { useContext } from "react";
import { CounterContext } from "./contexst/CounterContext";
import { ThemeContent } from "./contexst/ThemeContext";

export default function App() {
  const { counter, increase, decrease } = useContext(CounterContext);
  const { dark, toggleTheme } = useContext(ThemeContent);
  return (
    <>
      <div className="flex items-center justify-center">
        <div className={`flex flex-col justify-center items-center w-50 h-50 ${dark ? "bg-blue-950 text-white" : "bg-blue-300 text-black"}`}>
          <button className="mb-5" onClick={toggleTheme}> Theme Change</button>
          <h1>counter is: {counter}</h1>

          <div className="flex gap-2">
            <button onClick={increase}>increase</button>
            <button onClick={decrease}>decrease</button>
          </div>
        </div>
      </div>
    </>
  );
}
