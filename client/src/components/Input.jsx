function Input({ label, type, placeholder }) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm font-bold">{label}</label>
            <input
                className="bg-primary/10 rounded-2xl p-4 w-full"
                type={type}
                name={label}
                id={label}
                placeholder={placeholder}
                spellCheck={false}   // ✅ Correct casing
                autoComplete="off"
            />
        </div>
    );
}

export default Input;