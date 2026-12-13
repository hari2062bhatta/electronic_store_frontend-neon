import { createContext, useEffect, useState,} from "react";
import api from "../config/api";
import type { IUser, IUserApiResponse } from "../types/User.types";

interface IContext{
    user:IUser|null
    num:number
    getUser:()=>Promise<void>
}

export const  authContext=createContext<IContext|undefined>(undefined)




export const  AuthProvider=({children}:{children:React.ReactNode})=>{
    const [user,setUser]=useState<IUser|null>(null)

   
    const getUser=async()=>{
    try{
        const response=await api.get<IUserApiResponse>("/api/user/profile")
        setUser(response.data.data)         
    }
    catch(err:any){
        console.log(err.response)
    }
     useEffect(()=>{
            getUser();
    },[])
}
const num =10
    return <authContext.Provider value={{num ,user,getUser}}>
        {children}
    </authContext.Provider>


}