"use client"
import axios from "axios";
import Link from "next/link";
import {useState, useEffect} from "react";
import SearchBox from "./components/search";
import Pagination from "./components/pagination";

type TPost = {
    userId: number;
    id: number;
    title: string;
    body: string;
};
const Products =  () => {
    const [posts, setPosts] = useState<TPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getAllPosts = async() => {
        try {
            const res = await axios.get<TPost[]>(`/api/posts`);
            setPosts(res.data)
        } catch (error) {
            console.log(error)
            setError("Could not load posts. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }
    
    useEffect(() => {
        getAllPosts();
    },[])

  

    return (
        <>

            <SearchBox/>
            <div className="flex flex-col min-h-[calc(100vh-80px)]">

            <h1 className="text-center m-5 font-bold text-xl">Posts Page</h1>
            {error && <p role="alert" className="text-center text-red-600">{error}</p>}
            <div className="flex flex-wrap gap-7 justify-center ">
                {posts.slice(0,6).map((post) => (
                    <div key={post.id} className="col-3 m-5 border border-gray-200 bg-white p-5 md:w-1/3 lg:w-1/4 dark:border-gray-700 dark:bg-gray-800">
                        <h2 className="text-lg font-semibold line-clamp-1">{post.title}</h2>
                        <p className="mb-4 line-clamp-4 text-gray-600 dark:text-gray-300">{post.body}</p>
                        <Link href={`/posts/${post.id}`} className=" bg-blue-950 text-white px-4 py-2 rounded  hover:bg-blue-600">
                            Read More
                        </Link>
                    </div>
                ))}
            </div>
            <div className="sticky bottom-0 z-10 mt-auto border-t border-gray-200 bg-white py-4 dark:border-gray-700 dark:bg-teal-900">
            <Pagination/>
            </div>
            </div>

        </>
    )
}   

export default Products
