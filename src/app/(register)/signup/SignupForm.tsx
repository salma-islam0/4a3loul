"use client"
import { useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type SignupResponse = {
    message?: string;
};

const Signup = () => {
    const router = useRouter();
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        if (pass !== confirmPassword) {
            setError("Passwords do not match.")
            return
        }

        setIsSubmitting(true)
        try {
            const response = await fetch("/api/users/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username: name, email, password: pass }),
            })
            const data = (await response.json()) as SignupResponse

            if (!response.ok) {
                setError(data.message ?? "Unable to create your account. Please try again.")
                return
            }

            router.replace("/admin/manage")
            router.refresh()
        } catch {
            setError("Unable to reach the server. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
        <section dir="ltr" className="relative min-h-[calc(100vh-120px)] overflow-hidden">
            <Image
                                src="/imgs/loginpage.avif"
                                alt="Next.js logo"
                                priority
                                fill
                                className=" object-cover -z-10"
                    /> 
            <div className="flex flex-col items-center justify-center px-6 py-8 my-10 mx-auto h-full lg:py-0">
                <h1 className="text-2xl font-bold text-center mb-3">Add Admin</h1>
                
                <div className=" w-full  rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0  dark:border-gray-700">
                    <div className="p-4 bg-gray-100/20  space-y-4 md:space-y-6 sm:px-4">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Create an admin account
                        </h1>
                        <form className="space-y-2 md:space-y-2" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">User Name</label>
                                <input type="text" name="username" id="username" 
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Yehia Mohammed" required
                                onChange={(e)=> setName(e.target.value)}/>
                            </div>
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                                <input type="email" name="email" id="email" 
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required
                                onChange={(e)=> setEmail(e.target.value)}/>
                            </div>
                            <div>
                                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                                <input type="password" name="password" id="password" placeholder="••••••••" 
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required
                                onChange={(e)=> setPass(e.target.value)}/>
                            </div>
                            <div>
                                <label htmlFor="confirm-password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm password</label>
                                <input type="password" name="confirm-password" id="confirm-password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required
                                onChange={(e)=> setConfirmPassword(e.target.value)}/>
                            </div>
                            <button type="submit" disabled={isSubmitting} className="w-full text-gray-900 bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-gray-200 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
                                {isSubmitting ? "Creating admin..." : "Create admin"}
                            </button>
                            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
        </>
    )    
}
export default Signup;