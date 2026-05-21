import { createContext, useState } from "react";

export const CounterContext = createContext();
export function CounterProvider({ children }) {
  const [counter, setCounter] = useState(0);

  function increase() {
    setCounter((prev) => prev + 1);
  }

  function decrease() {
    setCounter((prev) => prev - 1);
  }
  return (
    <CounterContext.Provider value={{ counter, increase, decrease }}>
      {children}
    </CounterContext.Provider>
  );
}
