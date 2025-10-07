import Logo from "@/components/Logo";

export default function Layout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      <nav className="px-4 py-4 top-0 z-50 bg-bg">
        <ul className="flex gap-4 text-sm md:text-base md:gap-8">
          <li className="justify-center mr-auto">
            <Logo />
          </li>
        </ul>
      </nav>
      {children}
    </div>
  );
}
