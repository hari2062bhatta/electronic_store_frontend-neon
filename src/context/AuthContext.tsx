import { createContext, useEffect, useState,} from "react";
import api from "../config/api";
import type { IUser, IUserApiResponse } from "../types/User.types";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

interface IContext{
    user:IUser|null|undefined
    num:number
    logout:()=>Promise<void>
    getUser:()=>Promise<void>
}

export const  authContext=createContext<IContext|undefined>(undefined)


export const  AuthProvider=({children}:{children:React.ReactNode})=>{
    const [user,setUser]=useState<IUser|null>()
    const[loading,setLoading]=useState(true)
const navigate=useNavigate()
   
 const getUser = async () => {
    try {
      const response = await api.get("/api/user/profile");
      setUser(response.data.data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };


useEffect(() => {
 
  getUser();
}, []);
const logout = async () => {
  try {
    const response = await api.post("/api/user/logout");

    if (response.data.success) {
      setUser(null);
      navigate("/logout")
      toast.success("Logout successful");
    }

  } catch (err: any) {
    console.log("Logout error:", err.response?.data || err.message);
    toast.error("Logout failed");
  }
};

const num =10
    return <authContext.Provider value={{num ,user,getUser,logout}}>
        {children}
    </authContext.Provider>


}