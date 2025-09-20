import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold underline">ChatterBox</h1>
      <Image src="/logo.svg" alt="ChatterBox LOGO" width={100} height={24} />
    </div>
  );
}
