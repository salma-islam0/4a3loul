

const Pagination = () => {
    const pages = [1,2,3,4,5,6];
    return (
        <nav aria-label="Page navigation example mb-5" className="bg-teal-700">
            <ul className="flex text-sm mx-auto justify-center">
                <li>
                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-s-base border border-default-medium bg-neutral-secondary-medium text-sm font-medium text-body hover:bg-neutral-tertiary-medium hover:text-heading focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                        <span className="sr-only">Previous</span>
                        <svg className="w-4 h-4 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 19-7-7 7-7"/></svg>
                    </a>
                </li>
                
                {pages.map((pageN) => (
                   
                        <li key={pageN}>
                            <a href="#" className="flex h-9 w-9 items-center justify-center border border-default-medium bg-neutral-secondary-medium text-sm font-medium text-body hover:bg-neutral-tertiary-medium hover:text-heading focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">{pageN}</a>
                        </li>
                ))}
                
                <li>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-e-base border border-default-medium bg-neutral-secondary-medium text-sm font-medium text-body hover:bg-neutral-tertiary-medium hover:text-heading focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                    <span className="sr-only">Next</span>
                    <svg className="w-4 h-4 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7"/></svg>
                </a>
                </li>
            </ul>
        </nav>
    )
}

export default Pagination