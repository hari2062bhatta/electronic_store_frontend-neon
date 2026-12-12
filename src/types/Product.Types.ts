

export interface IProduct{

    product_name:string,
    id:number,
    stock:number,
    discount:number,
    price:number,
    category:string,
    description:string,
    img:string,
    brand:string
}

export interface ApiResponse{
   success:true,
   message:string,
   data:IProduct[]
}