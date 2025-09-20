const buttonVariants = {
    primary: 'bg-primary/80 hover:bg-primary text-white font-bold py-2 px-4  ',
    secondary: 'bg-info hover:bg-gray-700 text-white font-bold py-2 px-4 ',
}

function Button({ type, children }) {
    const base = "cursor-pointer rounded-xl"
    return (
        <button className={`${base} ${buttonVariants[type]}`}>
            <span>{children}</span>
        </button>
    )
}

export default Button
