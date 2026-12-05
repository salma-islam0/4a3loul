"use client";

import Link from "next/link";
import { useState } from "react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Close admin navigation" : "Open admin navigation"}
        aria-expanded={isOpen}
        aria-controls="admin-sidebar"
        className="fixed start-4 top-24 z-40 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 shadow-sm lg:hidden dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
          {isOpen ? (
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {isOpen && (
        <button
          type="button"
          aria-label="Close admin navigation"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeMenu}
        />
      )}

      <aside
        id="admin-sidebar"
        aria-label="Admin navigation"
        className={`${
          isOpen ? "fixed inset-y-0 start-0 z-50 block w-72 max-w-[85vw]" : "hidden"
        } min-h-screen shrink-0 border-e border-gray-200 bg-gray-100 text-gray-800 lg:static lg:block lg:w-64 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4 lg:hidden dark:border-gray-700">
          <span className="font-bold">Admin menu</span>
          <button
            type="button"
            aria-label="Close admin navigation"
            className="rounded-lg p-2 hover:bg-gray-200 dark:hover:bg-gray-700"
            onClick={closeMenu}
          >
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="h-full overflow-y-auto px-3 py-4" aria-label="Admin pages">
          <ul className="space-y-2 font-medium">
            <li>
              <Link href="/admin/manage" onClick={closeMenu} className="flex items-center rounded-lg px-3 py-3 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/add-patient" onClick={closeMenu} className="flex items-center rounded-lg px-3 py-3 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Add Patient</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/get-patients" onClick={closeMenu} className="flex items-center rounded-lg px-3 py-3 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>All Patients</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/post-table" onClick={closeMenu} className="flex items-center rounded-lg px-3 py-3 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Posts</span>
              </Link>
            </li>
            <li>
              <Link href="#" onClick={closeMenu} className="flex items-center justify-center rounded-lg bg-red-700 px-3 py-3 text-white hover:bg-red-800">
                <span>Log Out</span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
