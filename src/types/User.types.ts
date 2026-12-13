import type { IProduct } from "./Product.Types";


export interface  IUser{
    fullName:string,
    email:string,
    password:string,
    confirm_password:string
    contact:string,
    address:string,
    role?:"User"|"Admin"
}
export interface IUserApiResponse {
  success: boolean;
  data: IUser;
  message?: string;
}

export interface IUsersApiResponse{
    success:true,
    data:IUser[],
    message?:string
}

export interface ICart{
    id:number,
    userId:number,
    qty:number,
    p_id:number,
    product:IProduct
    
}

export interface ApiResponse<T>{
    success:boolean,
    message?:string,
    data:T
}