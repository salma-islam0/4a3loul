"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type MenuLink = {
  href: string;
  label: string;
};

type MobileHeaderMenuProps = {
  links: MenuLink[];
  isAdmin: boolean;
  isSuperAdmin: boolean;
};

const MobileHeaderMenu = ({ links, isAdmin, isSuperAdmin }: MobileHeaderMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div ref={menuRef} className="relative shrink-0 xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={isOpen}
        aria-controls="header-mobile-menu"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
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

      <nav
        id="header-mobile-menu"
        aria-label="القائمة الرئيسية"
        className={`${isOpen ? "flex" : "hidden"} absolute end-0 top-full z-50 mt-3 max-h-[calc(100vh-5rem)] w-[min(20rem,calc(100vw-2rem))] flex-col gap-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 text-slate-800 shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            className="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-50 hover:text-teal-700 dark:hover:bg-slate-700 dark:hover:text-teal-300"
          >
            {link.label}
          </Link>
        ))}
        {isAdmin && (
          <>
            <div className="my-1 border-t border-slate-200" />
            <Link href="/admin/manage" onClick={closeMenu} className="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-50 hover:text-teal-700 dark:hover:bg-slate-700 dark:hover:text-teal-300">Admin</Link>
            {isSuperAdmin && (
              <Link href="/signup" onClick={closeMenu} className="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-50 hover:text-teal-700 dark:hover:bg-slate-700 dark:hover:text-teal-300">Add Admin</Link>
            )}
          </>
        )}
      </nav>
    </div>
  );
};

export default MobileHeaderMenu;
