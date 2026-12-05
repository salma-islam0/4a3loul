import Link from "next/link";
import { prisma } from "@/app/prisma";

type SearchPageProps = {
    searchParams: Promise<{ query?: string | string[] }>;
};

const SearchPage = async ({ searchParams }: SearchPageProps) => {
    const params = await searchParams;
    const query = typeof params.query === "string" ? params.query.trim() : "";
    const posts = query
        ? await prisma.post.findMany({
              where: {
                  OR: [
                      { title: { contains: query, mode: "insensitive" } },
                      { content: { contains: query, mode: "insensitive" } },
                  ],
              },
              orderBy: { publishedAt: "desc" },
          })
        : [];

    return (
        <main className="flex min-h-[calc(100vh-80px)] flex-col">
            <h1 className="m-5 text-center text-xl font-bold">Search Results</h1>
            {query ? (
                <p className="text-center">
                    Results for &quot;{query}&quot;
                </p>
            ) : (
                <p className="text-center">Enter a search term to find posts.</p>
            )}

            {query && posts.length === 0 ? (
                <p className="m-5 text-center">No posts found.</p>
            ) : (
                <div className="flex flex-wrap justify-center gap-7">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            className="m-5 border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
                        >
                            <h2 className="line-clamp-1 text-lg font-semibold">{post.title}</h2>
                            <p className="mb-4 line-clamp-4 text-gray-600 dark:text-gray-300">
                                {post.content}
                            </p>
                            <Link
                                href={`/posts/${post.id}`}
                                className="rounded bg-blue-950 px-4 py-2 text-white hover:bg-blue-600"
                            >
                                Read More
                            </Link>
                        </article>
                    ))}
                </div>
            )}

            <Link href="/posts" className="m-5 self-center text-teal-700 underline">
                Back to posts
            </Link>
        </main>
    );
};

export default SearchPage;
