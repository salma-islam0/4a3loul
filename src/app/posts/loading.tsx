
const Skeleton = [1,2,3,4,5,6];
const PostsLoading = () => {
    return (
        <div className="animate-pulse">
            <div className="max-w-md mx-auto m-5">   
                <div className="h-11 w-full rounded-lg bg-gray-200 dark:bg-gray-700"></div>
            </div>

            <div className="mx-auto m-5 h-6 w-32 rounded bg-gray-200 dark:bg-gray-700"></div>

            <div className="flex flex-wrap gap-7 justify-center">
                {Skeleton.map((_, index) => (
                    <div key={index} className="border p-5 m-5 w-full md:w-1/3 lg:w-1/4 rounded-lg">
                        <div className="mb-4 h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700"></div>
                        
                        <div className="space-y-2 mb-6">
                            <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
                            <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700"></div>
                            <div className="h-4 w-4/6 rounded bg-gray-200 dark:bg-gray-700"></div>
                        </div>

                        <div className="h-9 w-28 rounded bg-gray-200 dark:bg-gray-700"></div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PostsLoading