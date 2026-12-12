import { Route, Routes } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";


const App=()=>{
   return <>
   <Navbar/>
   <Routes>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="register" element={<Register/>}/>
      <Route path="/" element={<Home/>}/>
      
   </Routes>
   
   </>
   
}

export default App;