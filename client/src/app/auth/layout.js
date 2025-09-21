import Spline from "@splinetool/react-spline/next";
import Image from "next/image";

export default function Layout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      <nav className="px-4 py-4 top-0 z-50 bg-bg">
        <ul className="flex gap-4 text-sm md:text-base md:gap-8">
          <li className="justify-center mr-auto">
            <a href="#" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                alt="ChatterBox LOGO"
                width={48}
                height={48}
              />
              <h1 className="text-xl font-bold">ChatterBox</h1>
            </a>
          </li>
        </ul>
      </nav>
      <div className="flex-1 flex place-items-center bg-primary/70 md:pr-10 lg:pr-20 xl:pr-24">
        <main className="w-full h-full relative flex-1">
          <div className="absolute top-[50%] left-[50%] -translate-y-[50%] -translate-x-[50%] w-full h-full flex flex-col justify-center items-center text-center text-black z-10">
            <h1 className="text-3xl lg:text-6xl md:text-4xl font-extrabold">
              Connect and Converse
            </h1>
            <p className="mt-4 text-xl">
              Experience seamless communication and build meaningful
              connections.
            </p>
          </div>
          <div className="absolute inset-0">
            <Spline scene="https://prod.spline.design/VmUSRhiQUr1UJltA/scene.splinecode" />
          </div>
        </main>
        {children}
      </div>
    </div>
  );
}
