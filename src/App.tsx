import { Route, Routes } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";


const App=()=>{
   return <>
   <Toaster position="top-center" reverseOrder={false}/>
   <Navbar/>
   <Routes>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/register" element={<Register/>}/>
      <Route path="/productdetails/:id" element={<ProductDetails/>}/>
      <Route path="/" element={<Home/>}/>

      <Route path="/cart" element={<Cart/>}/>
      
   </Routes>
   
   </>
   
}

export default App;