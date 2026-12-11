import { Loader2 } from "lucide-react";

const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark",

    secondary: "border border-slate-200 bg-white text-heading hover:bg-slate-50",

    ghost: "text-muted hover:bg-slate-100 hover:text-heading",
};

export default function Button({
    children,
    variant = "primary",
    loading = false,
    disabled = false,
    className = "",
    type = "button",
    ...props
}){
    return(
        <button 
        {...props}
        type = {type}
        disabled = {disabled || loading}
        className= {`
            inline-flex items-center justify-center gap-2
            roundedd-xl px-5 py-3 text-sm font-semibold
            transition-colours duration-200
            focus-variable:outline-2
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-primary
            disabled:opacity-50
            ${variants[variant]}
            ${className}
            `}
        > {loading && (<Loader2 size={18} className="animate-spin"/>)}
        {children} </button>
    );
}