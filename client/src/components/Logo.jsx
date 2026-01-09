import Link from "next/link";
import Image from "next/image";

function Logo({ compact = false, redirect = true, onClick = null }) {
    return (
        <Link href={redirect ? "/" : ""} className="flex items-center gap-2" onClick={onClick}>
            <Image
                src="/logo.svg"
                alt="ChatterBox LOGO"
                width={48}
                height={48}
            />
            {!compact && <h1 className="text-xl font-bold">ChatterBox</h1>}
        </Link>
    )
}

export default Logo;

