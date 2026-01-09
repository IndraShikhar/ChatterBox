import { cn } from "@/utils/Cn"
import Logo from "./Logo"
import { HomeIcon, SettingsIcon, User } from "lucide-react"

function Sidebar({ state, setState }) {

    const options = [
        { name: "Home", icon: <HomeIcon width={32} height={32} /> },
        { name: "Profile", icon: <User width={32} height={32} /> },
        { name: "Settings", icon: <SettingsIcon width={32} height={32} /> },
    ]

    function handleOptionClick(e) {
        // Handle option click
        e.preventDefault();
        e.stopPropagation();
    }

    return (
        <div
            onClick={() => {
                setState(true)
            }}
            className={cn(
                state ? "w-3/24" : "w-1/24",
                "bg-bg-light border-r border-border h-full p-4",
                "transition-all duration-300 overflow-hidden",
                "px-4 py-4"
            )}>
            <div>
                <Logo compact={!state} redirect={false} onClick={() => { }} />
            </div>
            <div className="mt-8 flex flex-col gap-4 px-2">
                {options.map((option) => (
                    <div key={option.name} onClick={(e) => {
                        handleOptionClick(e)
                    }} className="flex items-center gap-4 justify-baseline"
                    >
                        <div>{option.icon}</div>
                        {state && <span>{option.name}</span>}
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Sidebar
