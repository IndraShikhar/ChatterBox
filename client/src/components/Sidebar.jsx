import { cn } from "@/utils/Cn"
import Logo from "./Logo"
import { useRouter } from "next/navigation";


// Sidebar Component
// Props:
// - state: boolean
// - setState: function
// - options: array of { name: string, icon: JSX.Element, link: string }
function Sidebar({ state, setState, options = [] }) {
    const router = useRouter();

    function handleOptionClick(e, currentTarget) {
        // Handle option click
        e.preventDefault();
        router.push(currentTarget.link);
        e.stopPropagation();
    }

    return (
        <div
            onClick={() => {
                setState(state => !state)
            }}
            className={cn(
                state ? "w-3/24" : "w-1/24",
                "bg-bg-light border-r border-border h-full",
                "transition-all duration-300 overflow-hidden",
                "px-auto py-4"
            )}>
            <div className="px-4">
                <Logo compact={!state} redirect={false} onClick={() => { }} />
            </div>
            <div className={cn("mt-8 flex flex-col gap-4 px-4")}>
                {options.map((option) => (
                    <div key={option.name} onClick={(e) => {
                        handleOptionClick(e, option)
                    }} className="flex items-center gap-4 justify-baseline  hover:cursor-pointer hover:bg-bg-dark rounded-lg p-2"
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
