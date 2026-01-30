const buttonVariants = {
    primary: 'bg-primary/80 hover:bg-primary text-white text-sm font-bold py-2 px-6  ',
    secondary: 'bg-info hover:bg-gray-700 text-white text-sm font-bold py-2 px-6 ',
}

// Button Component
// Props:
// type: 'primary' | 'secondary'
// children: React.ReactNode
// className: string (optional)
function Button({ type, children, className }) {
    const base = "cursor-pointer rounded-xl"
    return (
        <button className={`${base} ${buttonVariants[type]} ${className}`}>
            <span>{children}</span>
        </button>
    )
}

export default Button
