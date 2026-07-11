"use client";

import { loginUser } from "@/api/authAPI";
import Button from "@/components/Button";
import Input from "@/components/Input";
import { loginUserThunk } from "@/store/slices/userSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";

function Page() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const dispatch = useDispatch();

  const handleLoginFormSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginUserThunk(formData));
  }


  return (
    <div className="w-1/2 xl:w-1/3 flex flex-col items-center gap-8 justify-center px-10">
      <div className="text-center flex flex-col gap-2 ">
        <h1 className="text-2xl lg:text-4xl md:text-3xl font-bold ">
          Welcome Back
        </h1>
        <p>Ready to dive back into the conversation?</p>
      </div>
      <div className="bg-bg w-full px-10 py-8 rounded-xl shadow-xl border-2 border-bg-light">
        <form onSubmit={handleLoginFormSubmit} className="flex flex-col gap-4">
          <Input
            type="text"
            label={"username"}
            placeholder={"Username"}
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          />
          <Input
            type="password"
            label={"Password"}
            placeholder={"**********"}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <a href="#" className="text-right text-primary text-sm">
            Forgot Password?
          </a>
          <Button type="primary" className="w-full" action="submit">
            Login
          </Button>
        </form>
      </div>
      <p className="text-center">
        Don&apos;t have an account yet?{" "}
        <button
          onClick={() => router.push("/auth/signup")}
          className="text-bg-light font-bold hover:text-bg-dark hover:underline"
        >
          Sign Up
        </button>
      </p>
    </div>
  );
}

export default Page;
