"use client"
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

type LoginResponse = {
    message?: string;
    user?: { isAdmin: boolean };
};

const Login = () => {
    const router = useRouter()
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            const response = await fetch("/api/users/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password: pass }),
            });
            const data = (await response.json()) as LoginResponse;

            if (!response.ok || !data.user) {
                setError(data.message ?? "Unable to sign in. Please try again.");
                return;
            }

            router.replace(data.user.isAdmin ? "/admin/manage" : "/");
            router.refresh();
        } catch {
            setError("Unable to reach the server. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }
return (
    <>
    <main dir="ltr" className=" -mt-10 h-[calc(100vh-120px)] mt-3 flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat">
        <Image
                    src="/imgs/loginpage.avif"
                    alt="Next.js logo"
                    priority
                    fill
                    className="w-full h-[calc(100vh-120px)] object-cover -z-10"
        />    
         <div className="py-4 px-4 md:px-8 my-20">
    <h1 className="text-2xl font-bold text-center my-5">Admin Login</h1>
            <div className=" items-center gap-6 max-w-6xl w-full lg:grid-cols-2">
                <div
                    className=" bg-gray-100/25 border border-slate-300 rounded-lg p-4 max-w-md mx-auto shadow-sm md:px-8 lg:mx-0 dark:border-neutral-700">

                    <div className="mb-8">
                    <h1 className="text-slate-900 text-3xl font-bold mb-2 dark:text-slate-50">Sign in</h1>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email"
                            className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Email</label>
                        <input type="email" id="email" name="email" placeholder="john@readymadeui.com" required
                            className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700"
                            onChange={(e)=> setEmail(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="password"
                            className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Password</label>
                        <input type="password" id="password" name="password" placeholder="••••••••" required
                            className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                            onChange={(e)=> setPass(e.target.value)}/>
                    </div>

                    <div className="flex items-start flex-wrap gap-2">
                        <label className="flex items-center group has-[input:checked]:text-slate-900">
                            <input id="remember" name="remember" type="checkbox"  className="sr-only" />
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded outline-1 outline-slate-300 dark:outline-neutral-700
                                        bg-white dark:bg-neutral-800
                                        group-has-[input:checked]:bg-blue-600
                                        group-has-[input:checked]:outline-blue-600
                                        group-focus-within:outline-2
                                        group-focus-within:outline-blue-600" aria-hidden="true">
                                <svg className="size-3 text-white opacity-0 group-has-[input:checked]:opacity-100"
                                viewBox="0 0 12 10" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M1 5l3 3 7-7" />
                                </svg>
                            </span>
                            <span className="ml-3 text-sm text-slate-700 dark:text-slate-300">
                                Remember me
                            </span>
                        </label>

                        <a href="#"
                            className="ml-auto text-sm font-medium text-blue-500 dark:text-foreground  hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                            Forgot password?
                        </a>
                    </div>

                    <button type="submit" disabled={isSubmitting}
                        className="w-full py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                        {isSubmitting ? "Signing in..." : "Sign in"}
                    </button>
                    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

                    </form>
                </div>

                 </div> 
             </div>  
    </main>
    </>
)
}

export default Login;