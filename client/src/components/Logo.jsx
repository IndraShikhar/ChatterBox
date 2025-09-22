import Link from "next/link";
import Image from "next/image";

function Logo() {
    return (
        <Link href="/" className="flex items-center gap-2">
            <Image
                src="/logo.svg"
                alt="ChatterBox LOGO"
                width={48}
                height={48}
            />
            <h1 className="text-xl font-bold">ChatterBox</h1>
        </Link>
    )
}

export default Logo;

