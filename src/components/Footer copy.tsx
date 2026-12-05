import { clinic } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-7 text-sm text-slate-600 dark:text-slate-300">
        <span>
          {clinic.name} © {new Date().getFullYear()}. جميع الحقوق محفوظة.
        </span>
        {/* اعملي صفحة app/privacy/page.tsx وبدّلي الرابط */}
        <a href="/privacy" className="font-semibold text-teal-800 hover:underline dark:text-teal-300">
          سياسة الخصوصية
        </a>
      </div>
    </footer>
  );
}
