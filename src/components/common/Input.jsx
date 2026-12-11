import { useId , useState} from "react";
import {Eye, EyeOff} from "lucide-react";

export default function Input({
    label,
    type = "text",
    error,
    ...props
}) {
    const id = useId();
    const [ visible , setVisible] = useState(false);

    const isPassword = type === "password";
    return (
        <div className="space-y-2">
            <label 
            htmlFor={id}
            className="block text-sm font-medium text-heading"
            >
                {label}
            </label>
        
            <div className="relative">
                <input 
                {...props}
                id= {id}
                type={isPassword && visible ? "text" : type}
                aria-invalid= {Boolean(error)}
                aria-describedby={error ? `${id}-error`: undefined} 
                className= {`
                w-full rounded-xl border bg-white
                px-4 py-3 text-sm outline-none
                placeholder:text-slate-400
                focus:border-primary focus:ring-2 
                focus:ring-indigo-100
                ${error? "border-red-400": "border-slate-200"}
                ${isPassword? "pr-12": ""}
                `}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={()=> setVisible(!visible)}
                        aria-label={visible?"Hide password": "Show password"}
                        className="absolute right-4 top-1/2
                                   -translate-y-1/2 text-muted"
                    >
                        {visible? <EyeOff size={18}/>: <Eye size={18}/>}
                    </button>
                )}
            </div>

            {error && (
                <p id={`${id}-error`} className="text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}