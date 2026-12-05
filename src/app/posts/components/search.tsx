"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";


const SearchBox = () => {
    const router = useRouter()
    const [searchTerm, setSearchTerm] = useState("");
    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const query = searchTerm.trim();
        if (!query) return;

        router.push(`/posts/searchResults?query=${encodeURIComponent(query)}`);
    }
    return (
        
        <form className="max-w-md mx-auto m-5" onSubmit={handleSubmit}>   
            <label htmlFor="search" className="block mb-2.5 text-sm font-medium text-heading sr-only ">Search</label>
            <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <svg className="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/></svg>
                </div>
                <input type="search" id="search" className="block w-full rounded-base border border-default-medium bg-neutral-secondary-medium p-3 ps-9 text-sm text-heading shadow-xs placeholder:text-body dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400" required
                onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="absolute end-1.5 bottom-1.5 cursor-pointer text-white bg-teal-700 hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none">Search</button>
            </div>
        </form>

    )
}

export default SearchBox