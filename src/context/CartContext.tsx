import { createContext, useEffect, useState } from "react";
import type { ApiResponse, ICart } from "../types/User.types";
import api from "../config/api";
import toast from "react-hot-toast";

interface ICartContextTypes {
  carts: ICart[];
  loading: boolean;
  error: boolean;
  getCarts: () => Promise<void>;
  addCart: (id: string) => Promise<void>;
  updateCart: (id: string, type: "increment" | "decrement") => Promise<void>;
  removeCart:(id:string)=>Promise<void>;
}

export const cartContext = createContext<ICartContextTypes | undefined>(
  undefined
);

export const CartProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [carts, setCarts] = useState<ICart[]>([]);

  // Get all carts
  const getCarts = async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await api.get<ApiResponse<ICart[]>>(
        "/api/cart/viewcart"
      );

      if (response.data.success) {
        setCarts(response.data.data);
      }
    } catch (err) {
      setError(true);
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Add product to cart
  const addCart = async (id: string) => {
    try {
      const response = await api.post(`/api/cart/addcart/${id}`);
      console.log(response)

      if (response.data.success) {
        toast.success("Product added");
        await getCarts();
      } else {
        toast.error("Failed to add product");
      }
    } catch (err:any) {

       if(err.response.data.message=="Product already added to cart"){
         toast.error("Product already added to cart")
         return
       }
      console.log(err);
    }
  };

  // Update cart quantity
  const updateCart = async (
    id: string,
    type: "increment" | "decrement"
  ) => {
    try {
      const response = await api.patch(
        `/api/cart/update/${id}/${type}`
      );
       
      if (response.data.success) {
        await getCarts();
      } else {
        toast.error("Failed to update cart");
      }
    } catch (err:any) {
        if(err.response.data.message=="Maximum available stock reached"){
            toast.error("Maximum available stock reached")
            return 
        }
      toast.error("Something went wrong");
      console.log(err);
    }
  };

  const removeCart=async(id:string)=>{
    try{
            const response=await api.delete(`/api/cart/delete/${id}`)
            if(response.data.success){
                toast.success("cart deleted")
                await getCarts()
            }
    }
    catch(err){

    }
  }

  useEffect(() => {
    getCarts();
  }, []);

  return (
    <cartContext.Provider
      value={{
        carts,
        loading,
        error,
        getCarts,
        addCart,
        updateCart,
        removeCart,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};