

export interface  IUser{
    fullName:string,
    email:string,
    password:string,
    confirm_password:string
    contact:string,
    address:string,

    role?:"User"|"Admin"
}


export interface IUserApiResponse{
    success:true,
    data:IUser[],
    message?:string
}