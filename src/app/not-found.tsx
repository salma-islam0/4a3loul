import Link from "next/link";
const Notfound = () => {
  return (
    <section className="flex items-center p-16 bg-gray-50 text-slate-900 dark:bg-gray-950 dark:text-white" style={{ height: 'calc(100vh - 120px)' }}>
        <div className="container flex flex-col items-center ">
            <div className="flex flex-col gap-6 max-w-md text-center">
                <h2 className="font-extrabold text-9xl text-slate-900 dark:text-white">
                    <span className="sr-only">Error</span>404
                </h2>
                <p className="text-2xl md:text-3xl dark:text-gray-900">Sorry, we couldn't find this page.</p>
                <Link href="/" className="px-8 py-4 text-xl font-semibold rounded bg-gray-900 text-gray-50 hover:text-gray-300">Back to home</Link>
            </div>
        </div>
    </section>
  );
};

export default Notfound