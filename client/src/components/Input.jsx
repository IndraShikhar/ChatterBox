// Input Component
// Props:
// - label: string
// - type: string
// - placeholder: string
// - message: string (optional)
// - error: string (optional)
function Input({ label, type, placeholder, message, error, value, onChange }) {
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
                value={value}
                onChange={onChange}
            />
            {message && <p className="text-sm text-gray-500">{message}</p>}
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}

export default Input;