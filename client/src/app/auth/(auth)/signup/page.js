"use client";

import { registerUser } from "@/api/authAPI";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function Page() {
  const router = useRouter();
  const [onboarding, setOnboarding] = useState("");

  return (
    <div className="w-1/2 xl:w-1/3 flex flex-col items-center gap-8 justify-center px-10">
      <div className="text-center flex flex-col gap-2 ">
        <h1 className="text-2xl lg:text-4xl md:text-3xl font-bold ">
          Create an Account
        </h1>
        <p>Join the conversation today!</p>
      </div>
      <div className="bg-bg w-full px-10 py-8 rounded-xl shadow-xl border-2 border-bg-light">
        {onboarding ? (
          <div className="flex flex-col items-center mt-8 h-full">
            <h1 className="font-bold text-2xl">Successfully Registered</h1>
            <p className="text-lg text-center">
              Check your email to complete the registration process
            </p>
            <Link
              href={"/auth/login"}
              className="bg-primary text-white px-4 py-2 rounded-lg mt-4"
            >
              Login
            </Link>
            <Link
              href={"/auth/onboarding/" + onboarding}
              className="text-xs overflow-hidden text-gray-500"
            >
              {onboarding}
            </Link>
          </div>
        ) : (
          <SignUpForm setOnboarding={setOnboarding} />
        )}
      </div>
      <p className="text-center">
        Already have an account?{" "}
        <button
          onClick={() => router.push("/auth/login")}
          className="text-bg-light font-bold hover:text-bg-dark hover:underline"
        >
          Login
        </button>
      </p>
    </div>
  );
}

function SignUpForm({ setOnboarding }) {
  const formData = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  function handleSignupFormSubmit(e) {
    e.preventDefault();

    (async () => {
      const res = await registerUser({
        email: formData.email,
        username: formData.username,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });
      setOnboarding(res.onboardingToken);
    })();
  }

  return (
    <form onSubmit={handleSignupFormSubmit} className="flex flex-col gap-4">
      <Input
        type="text"
        label={"Email address"}
        placeholder={"you@example.com"}
        value={formData.email}
        onChange={(e) => (formData.email = e.target.value)}
      />
      <Input
        type="text"
        label={"Username"}
        placeholder={"Username"}
        value={formData.username}
        onChange={(e) => (formData.username = e.target.value)}
      />
      <Input
        type="password"
        label={"Password"}
        placeholder={"**********"}
        value={formData.password}
        onChange={(e) => (formData.password = e.target.value)}
      />
      <Input
        type="password"
        label={"Confirm Password"}
        placeholder={"**********"}
        value={formData.confirmPassword}
        onChange={(e) => (formData.confirmPassword = e.target.value)}
      />
      <Button type="primary" className="w-full mt-2" action={"submit"}>
        Sign Up
      </Button>
    </form>
  );
}

export default Page;
