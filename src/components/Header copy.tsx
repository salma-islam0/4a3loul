import { clinic } from "@/lib/clinic";
import { PlusIcon } from "./icons";
import Link from "next/link";
import MobileHeaderMenu from "./MobileHeaderMenu";
import { getCurrentUser, isSuperAdmin } from "@/lib/verifyAdmin";
import DarkMode from "./darkMode";
const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/booking", label: "الحجز" },
  // { href: "#doctor", label: "عن الدكتور" },
  { href: "/blog", label: "المقالات" },
  { href: "/#contact", label: "تواصل" },
];

const Header = async () => {
  const user = await getCurrentUser();
  const superAdmin = isSuperAdmin(user);
  const isAdmin = user?.isAdmin === true || superAdmin;

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full border-b border-slate-200 bg-white text-gray-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-2 text-base font-extrabold sm:gap-3 sm:text-xl">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 sm:h-11 sm:w-11">
            <PlusIcon className="h-6 w-6" />
          </span>
          <span className="truncate">{clinic.name}</span>
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-5 font-semibold xl:flex 2xl:gap-7">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-teal-700">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <DarkMode />
          <Link
            href="/booking"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-xl bg-teal-700 px-3 text-sm font-bold text-white hover:bg-teal-800 sm:min-h-11 sm:px-5"
          >
            احجز كشف
          </Link>
          <MobileHeaderMenu links={links} isAdmin={isAdmin} isSuperAdmin={superAdmin} />
        </div>

        <div className="hidden items-center gap-3 font-semibold xl:flex">
          {isAdmin && (
            <Link href="/admin/manage" className="whitespace-nowrap hover:text-teal-700">Admin</Link>
          )}
          {superAdmin && (
            <Link href="/signup" className="whitespace-nowrap hover:text-teal-700">Add Admin</Link>
          )}
        </div>

      </div>
    </header>
  );
}

export default Header
