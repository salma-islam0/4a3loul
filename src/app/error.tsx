"use client"
import Link from "next/dist/client/link";

type ErrorProps = {
    error:Error;
    reset:()=> void;
}

const Error = ({error, reset} : ErrorProps ) => { 
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl text-red-500 font-bold mb-4">Oops! Something went wrong.</h1>
            <p className="text-lg text-gray-300 mb-8">{error?.message}</p>
            <button onClick ={reset}>Try Again</button>
            <button className="mt-5 px-4 py-2 bg-gray-500 text-white rounded hover:bg-blue-600">
                <Link href="/">Home Page</Link>
            </button>
        </div>
    )
}

export default Error