import { Children, createContext, type ReactNode } from "react";

interface IContext{
    num:number
}

export const  authContext=createContext<IContext|undefined>(undefined)



export const  AuthProvider=({children}:{children:React.ReactNode})=>{
const num =10
    return <authContext.Provider value={{num}}>
        {children}
    </authContext.Provider>


}