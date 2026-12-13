import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import logo from "../assets/logo.jpg";
import toast from "react-hot-toast";
import { useContext, useState } from "react";
import api from "../config/api";
import { useNavigate } from "react-router";
import { authContext } from "../context/AuthContext";

const Login = () => {
  const {getUser}=useContext(authContext)!
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (!email.trim() || !password.trim()) {
      return toast.error("pleased fill email and password");    
    }
     try {
        const response = await api.post("/api/user/login", {
          email,
          password,
        });
        console.log(response)
        if (response.data.success) {
          toast.success("login successfull");
          navigate("/");
        await getUser()

          setEmail("");
          setPassword("");
        } else {
          toast.error("login failed");
        }
      } catch (err) {
        console.log(err)
        toast.error(`${err}`);
      }
  };
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 p-4">
      <div className="flex w-full max-w-3xl flex-col sm:flex-row overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Left Side */}
        <div className="relative flex w-full sm:w-[42%] flex-col items-center justify-center bg-[#0C6967] px-6 py-10 sm:py-6 text-white">
          {/* Logo */}
          <div className="absolute top-4 left-4 h-10 w-10 overflow-hidden rounded-full border-2 border-white">
            <img className="h-full w-full object-cover" src={logo} alt="logo" />
          </div>

          <div className="text-center">
            <h1 className="font-['Allura'] text-4xl sm:text-5xl">
              Hello Friend!
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-100">
              Enter your personal details
              <br />
              and start your journey with us.
            </p>

            <button className="mt-5 rounded-full border border-white px-8 py-2 text-sm font-semibold transition hover:bg-white hover:text-[#0C6967]">
              SIGN UP
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex w-full sm:w-[58%] flex-col justify-center px-6 py-8 sm:px-8">
          <h1 className="text-center font-['Allura'] text-4xl text-[#0C6967]">
            Welcome Back
          </h1>

          <p className="mt-1 text-center text-sm text-gray-400">
            Login to continue to your account
          </p>

          <form className="mt-6 flex flex-col gap-4">
            {/* Email */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-3 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <MdEmail size={20} />

              <input
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                name="email"
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            {/* Password */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-3 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <RiLockPasswordFill size={20} />

              <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                name="password"
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <span className="cursor-pointer text-xs text-gray-500 hover:text-[#0C6967]">
                Forgot Password?
              </span>
            </div>

            {/* Login Button */}
            <button
              type="button"
              onClick={(e) => login(e)}
              className="rounded-lg bg-[#D95103] py-3 text-sm font-semibold text-white transition hover:bg-[#b94302]"
            >
              LOGIN
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?
            <span className="ml-1 cursor-pointer font-semibold text-[#0C6967]">
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
