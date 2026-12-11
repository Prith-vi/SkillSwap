import { useState } from "react";
import {Link, Navigate, useNavigate, useLocation } from "react-router-dom";

import { ArrowLeftRight } from "lucide-react";
import {useAuth} from "../hooks/useAuth.js";
import Button from "../components/common/Button.jsx";
import Input from "../components/common/Input.jsx";
import Loader from "../components/common/Loader.jsx";

export default function Login(){
    const {login , isAuthenticated, loading} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const destination = location.state?.from?.pathname || "/dashboard";
    const [form , setForm ] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [ submitting , setSubmitting] = useState(false);

    const handleChange = (event)=>{
        const { name, value} = event.target;
        setForm((prev) => ({...prev , [name]: value}));
    };

    const handleSubmit = async(event)=>{
        event.preventDefault();

        setError("");
        setSubmitting(true);

        try{
            await login(form);
            navigate(destination, {replace: true});
        }catch(error){
            setError(error.message);
        }finally{
            setSubmitting(false);
        }
    };
    
    if(loading) return <Loader/>;

    if(isAuthenticated){
        return <Navigate to={destination} replace/>;
    }

    return(
        <main className="grid min-h-screen bg-white lg:grid-cols-2">
            <section className="hidden flex-col justify-between bg-slate-950 p-12 text-white lg:flex">
                <Link to="/" className="flex items-center gap-3  text-indigo-400 text-xl font-bold">
                    <ArrowLeftRight/>
                    SkillSwap
                </Link>
                <div>
                    <p className="mb-5 text-indigo-400">
                        LEARN. TEACH. CONNECT.
                    </p>

                    <h1 className="max-w-xl text-6xl font-bold leading-tight
                    tracking-tight">
                        Great Things happen when knowledge is shared.
                    </h1>

                    <p className="mt-6 max-w-md text-indigo-100">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus minus, a, quo assumenda aperiam similique laudantium fugit aliquid deserunt voluptate placeat, accusamus ullam
                    </p>

                </div>
            </section>
            <section className="flex items-center justify-center p-6">
                <div className="w-full max-w-md">
                    <Link to="/" className="mb-10 inline-flex items-center gap-3 font-bold text-primary">
                        <ArrowLeftRight size={28}/> <span className="text-2xl">SkillSwap</span>
                    </Link>

                    <h2 className="text-4xl font-bold tracking-tight">
                        Welcome Back
                    </h2>

                    <p className="mt-3 text-xl text-muted">
                        Sign in to continue your journey.
                    </p>

                    <form onSubmit = {handleSubmit} className="mt-8  space-y-5">
                        {error && (
                            <p  role = "alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </p>
                        )}

                        <Input
                            label="Email address"
                            name = "email"
                            type = "email"
                            placeholder = "you@example.com"
                            value = {form.email}
                            onChange = {handleChange}
                            autoComplete = "email"
                            required
                        />

                        <Input
                            label = "Password"
                            name="password"
                            type = "password"
                            placeholder = "Enter your password"
                            value = {form.password}
                            onChange= {handleChange}
                            autoComplete = "current-password"
                            required
                        />

                        <Button 
                            type="submit"
                            loading={submitting}
                            className="w-full"
                        >
                            {submitting ? "Signing in ..." : "Sign in"}
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-m text-primary-dark">
                        New to SkillSwap?{" "}
                        <Link
                            to= "/"
                            className=" pl-1 font-semibold text-primary"
                        >
                            Create an account
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    )
}