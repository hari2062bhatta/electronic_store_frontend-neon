import { createContext } from "react";

interface ICartContextTypes{
num:number
}
export const  cartContext=createContext<ICartContextTypes|undefined>(undefined)



export const CartProvider=({children}:{children:React.ReactNode})=>{
const num=10
    return <cartContext.Provider value={{num}}>
        {children}
    </cartContext.Provider>

}