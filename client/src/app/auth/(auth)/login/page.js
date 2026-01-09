"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();

  return (
    <div className="w-1/2 xl:w-1/3 flex flex-col items-center gap-8 justify-center px-10">
      <div className="text-center flex flex-col gap-2 ">
        <h1 className="text-2xl lg:text-4xl md:text-3xl font-bold ">
          Welcome Back
        </h1>
        <p>Ready to dive back into the conversation?</p>
      </div>
      <div className="bg-bg w-full px-10 py-8 rounded-xl shadow-xl border-2 border-bg-light">
        <form action="#" className="flex flex-col gap-4">
          <Input
            type="text"
            label={"Email address"}
            placeholder={"you@example.com"}
          />
          <Input
            type="password"
            label={"Password"}
            placeholder={"**********"}
          />
          <a href="#" className="text-right text-primary text-sm">
            Forgot Password?
          </a>
          <Button type="primary" className="w-full">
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
