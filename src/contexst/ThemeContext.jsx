import { createContext, useState } from "react";

export const ThemeContent = createContext()

export function ThemeProvider({children}){
  
const [dark, setDark] = useState(false)

function toggleTheme() {
    setDark((prev) => !prev)
    
}

return (
    <ThemeContent.Provider value={{dark, toggleTheme}}>
 {children} 
    </ThemeContent.Provider>
)

}