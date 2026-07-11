import { cn } from "@/utils/Cn"

const buttonVariants = {
    primary: 'bg-primary/80 hover:bg-primary text-white text-sm font-bold py-2 px-6  ',
    secondary: 'bg-info hover:bg-gray-700 text-white text-sm font-bold py-2 px-6 ',
}

// Button Component
// Props:
// type: 'primary' | 'secondary'
// children: React.ReactNode
// className: string (optional)
function Button({ type, children, className, action, onClick, icon, disabled }) {
    const base = "cursor-pointer rounded-xl"
    return (
        <button disabled={disabled} className={cn(base, buttonVariants[type], className)} type={action} onClick={onClick}>
            {icon && <span className="mr-2">{icon}</span>}
            <span>{children}</span>
        </button>
    )
}

export default Button
