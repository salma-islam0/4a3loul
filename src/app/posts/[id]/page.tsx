"use client"
import axios from "axios";
import { useState, useEffect, use } from "react";


const PostPage =  ({params} : {params:  Promise<{ id: string }>}) => { 
    const  {id}  = use(params);

    type Tposts = {
        id: number;
        title: string;
        body: string;
    };    

    const [post0, setPost] = useState<Tposts | null>(null);

    const getPost =async () => {
        try {
            const res= await axios.get(`https://dummyjson.com/posts/${id}`)
            setPost(res.data)
        }catch(error) {
            console.log(error)
        }
    }

    useEffect(() => { 
        getPost();
    },[])

    return (
        <>
        <h1 className="text-2xl font-bold mt-6 text-center">Post Page</h1>
        <div className="m-5 flex flex-col justify-center rounded-lg bg-gray-100 p-6 text-gray-700 dark:bg-gray-800 dark:text-gray-100">
            <h1 className="text-xl font-semibold mb-4" >{post0?.title}</h1>
            <p>{post0?.body}</p> 
        </div>

        </>
    )
}

export default PostPage;