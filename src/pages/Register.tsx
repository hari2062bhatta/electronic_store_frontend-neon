import { IoPerson } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaPhoneAlt } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import logo from "../assets/logo.jpg";
import { useState } from "react";
import { type IUser, type IUsersApiResponse } from "../types/User.types";
import toast from "react-hot-toast";
import api from "../config/api";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<IUser>({
    fullName: "",
    contact: "",
    email: "",
    password: "",
    address: "",
    confirm_password: "",
  });

  const handleData = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    e.preventDefault();
    setUser({ ...user, [e.target.name]: e.target.value });
  };
  const submitUser = async () => {
    if (
      !user.email.trim() ||
      !user.fullName.trim() ||
      !user.password.trim() ||
      !user.contact.trim()
    ) {
      toast.error("fill all the filed ");
      return;
    }
    if (user.confirm_password != user.password) {
      toast.error("password donot match ");
      return;
    }
    try {
      const response = await api.post<IUsersApiResponse>("/api/user/create", {
        fullName: user.fullName.trim(),
        password: user.confirm_password,
        email: user.email.trim(),
        contact: user.contact.trim(),
        address: user.address.trim(),
      });
      if (response.data.success) {
        toast.success("user created successfully");
        setUser({
          fullName: "",
          contact: "",
          email: "",
          password: "",
          address: "",
          confirm_password: "",
        });
        navigate("/login");
      }
      else{
        toast.error("user registration failed")
      }
    } catch (err: any) {
      console.log(err.response);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 p-4">
      <div className="flex w-full max-w-5xl flex-col sm:flex-row overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Left Side */}
        <div className="relative flex w-full sm:w-[45%] flex-col items-center justify-center bg-[#0C6967] px-6 py-10 sm:px-8 text-white">
          {/* Logo */}
          <div className="absolute top-5 left-5 h-11 w-11 overflow-hidden rounded-full border-2 border-white">
            <img className="h-full w-full object-cover" src={logo} alt="logo" />
          </div>

          <div className="text-center">
            <h1 className="font-['Allura'] text-4xl sm:text-6xl">
              Welcome Back
            </h1>

            <p className="mt-4 text-sm leading-6 text-gray-100">
              To keep connected with us please
              <br />
              login with your personal info.
            </p>

            <button
              type="button"
              className="mt-7 rounded-full border border-white px-8 py-2 text-sm font-semibold transition hover:bg-white hover:text-[#0C6967]"
            >
              SIGN IN
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex w-full sm:w-[55%] flex-col justify-center px-5 py-8 sm:px-10 sm:py-8">
          <h1 className="text-center font-['Allura'] text-4xl sm:text-5xl text-[#0C6967]">
            Create Account
          </h1>

          <p className="mt-1 text-center text-sm text-gray-400">
            Create your account to get started
          </p>

          <form className="mt-6 flex flex-col gap-3">
            {/* Name */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-4 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <IoPerson className="text-lg shrink-0" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Full name"
                onChange={(e) => handleData(e)}
                value={user.fullName}
                name="fullName"
                autoComplete="name"
                required
              />
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-4 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <MdEmail className="text-lg shrink-0" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Email"
                type="email"
                onChange={(e) => handleData(e)}
                value={user.email}
                name="email"
                autoComplete="email"
                required
              />
            </div>

            {/* Address */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-4 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <CiLocationOn className="text-xl shrink-0" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Address"
                onChange={(e) => handleData(e)}
                value={user.address}
                name="address"
                required
                autoComplete="street-address"
              />
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-4 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <FaPhoneAlt className="text-sm shrink-0" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Contact number"
                onChange={(e) => handleData(e)}
                value={user.contact}
                type="tel"
                required
                name="contact"
                autoComplete="tel"
              />
            </div>

            {/* Password */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-4 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <RiLockPasswordFill className="text-lg shrink-0" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Password"
                onChange={(e) => handleData(e)}
                value={user.password}
                name="password"
                type="password"
                autoComplete="new-password"
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-4 py-3 text-gray-500 transition focus-within:ring-2 focus-within:ring-[#0C6967]">
              <RiLockPasswordFill className="text-lg shrink-0" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Confirm password"
                onChange={(e) => handleData(e)}
                value={user.confirm_password}
                name="confirm_password"
                type="password"
                autoComplete="new-password"
                required
              />
            </div>

            {/* Register Button */}
            <button
              type="button"
              onClick={submitUser}
              className="mt-2 cursor-pointer rounded-lg bg-[#D95103] py-3 text-sm font-semibold text-white transition hover:bg-[#b94302]"
            >
              CREATE ACCOUNT
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-500">
            Already have an account?
            <span className="ml-1 cursor-pointer font-semibold text-[#0C6967]">
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
