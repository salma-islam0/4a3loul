"use client"
import type { Post } from "@/generated/prisma/client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react"


const Blog = ()=> {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [posts, setPosts] = useState<Post[]>([])
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    useEffect(()=> {
        let isActive = true;
        const fetchPosts= async()=> {
            try{
                const res = await axios.get<Post[]>(`/api/posts`)
                const data = res.data
                if (!Array.isArray(data)) {
                    throw new Error("Posts API returned an invalid response");
                }
                if (!isActive) return;
                setPosts(data)

                if (data.length > 0) {
                    setCurrentIndex(Math.floor(Math.random() * data.length));
                }
            }catch(error) {
                console.error("Failed to load blog posts", error)
                if (isActive) setLoadError(true);
            } finally {
                if (isActive) setIsLoading(false);
            }
        }
        fetchPosts()
        return () => {
            isActive = false;
        };
    }, [])
    
    const currentPost = posts[currentIndex]

    return (
      <section className="max-w-3xl mx-auto my-12 px-4 mt-30">
      <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">المقالات</h1>
      {isLoading ? (
        <p role="status" className="text-gray-600 dark:text-gray-300">جاري تحميل المقالات...</p>
      ) : loadError ? (
        <p role="alert" className="text-red-600">تعذر تحميل المقالات. تحقق من اتصال الخادم ثم حاول مرة أخرى.</p>
      ) : !currentPost ? (
        <p className="text-gray-600 dark:text-gray-300">لا توجد مقالات لعرضها حالياً.</p>
      ) : (
      <>
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md md:p-8 dark:border-gray-700 dark:bg-gray-800">
        <span className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950 dark:text-teal-200">
          مقال مختار
        </span>

        <h2 className="mb-3 text-2xl font-bold text-gray-800 dark:text-gray-100">
          {currentPost.title}
        </h2>

        <p className="mb-6 line-clamp-3 leading-relaxed text-gray-600 dark:text-gray-300">
          {currentPost.content}
        </p>

        <div className="flex items-center justify-between">
          <Link
            href={`/posts/${currentPost.id}`}
            className="text-teal-600 font-semibold hover:underline"
          >
            اقرأ المقال كاملاً ←
          </Link>

          {/* Optional: keep this button if you still want users to manually cycle, or delete it */}
          <button
            onClick={() =>
              setCurrentIndex((prevIndex) => (prevIndex + 1) % posts?.length)
            }
            className="cursor-pointer text-sm text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
             التالي ←
          </button>
        </div>
      </div>
      </>
      )}

      <div className="text-center mt-8">
        <Link
          href="/posts"
          className="inline-block bg-teal-700 hover:bg-teal-900 text-white font-semibold px-6 py-3 rounded-xl transition"
        >
          عرض جميع المقالات
        </Link>
      </div>
    </section>
    );
    
}

export default Blog