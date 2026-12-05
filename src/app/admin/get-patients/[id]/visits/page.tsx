"use client";

import { TgetpatientID } from "@/lib/patient";
import axios from "axios";
import { useRouter } from "next/navigation";
import { use, useState } from "react";

const today = () => new Date().toLocaleDateString("en-CA"); // yyyy-mm-dd

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-black placeholder-gray-400 transition focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:bg-gray-800";

const AddVisit = ({ params }: TgetpatientID) => {
  const { id } = use(params); // params Promise ← بنفكها بـ use
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(today());
  const [complaint, setComplaint] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [notes, setNotes] = useState("");
  const [nextVisit, setNextVisit] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    try {
      setLoading(true);
      await axios.post(`/api/patients/${id}/visits`, {
        date, // yyyy-mm-dd مش Date
        complaint,
        diagnosis,
        treatment,
        notes,
        nextVisit,
      });
      router.replace(`/admin`); // بدّليها لصفحة المريض لو عندك
      router.refresh();
    } catch (error) {
      const data = axios.isAxiosError(error) ? error.response?.data : undefined;
      setStatus({
        type: "error",
        message: data?.error || data?.message || "حصلت مشكلة، راجع الحقول.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="mx-auto my-6 w-full max-w-2xl px-1 sm:my-8 sm:px-4">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <div className="bg-black text-white px-4 py-5 border-b border-gray-800 sm:px-6">
          <h2 className="text-xl font-bold tracking-tight">زيارة جديدة</h2>
          <p className="text-xs text-gray-400 mt-1">سجّل بيانات الزيارة</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-4 text-slate-900 dark:text-white sm:p-6 md:p-8">
          {status && (
            <div
              role="alert"
              className={`p-3.5 rounded-xl text-sm font-medium border ${
                status.type === "success"
                  ? "bg-teal-50 text-teal-800 border-teal-200"
                  : "bg-red-50 text-red-800 border-red-200"
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="date" className="block text-sm font-semibold mb-1.5">تاريخ الزيارة</label>
              <input id="date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="nextVisit" className="block text-sm font-semibold mb-1.5">الزيارة القادمة</label>
              <input id="nextVisit" type="date" value={nextVisit} onChange={(e) => setNextVisit(e.target.value)} className={inputClass} />
            </div>
          </div>

          <div>
            <label htmlFor="complaint" className="block text-sm font-semibold mb-1.5">
              الشكوى <span className="text-teal-700">*</span>
            </label>
            <textarea id="complaint" required rows={2} value={complaint} onChange={(e) => setComplaint(e.target.value)} className={inputClass} />
          </div>

          <div>
            <label htmlFor="diagnosis" className="block text-sm font-semibold mb-1.5">التشخيص</label>
            <textarea id="diagnosis" rows={2} value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} className={inputClass} />
          </div>

          <div>
            <label htmlFor="treatment" className="block text-sm font-semibold mb-1.5">العلاج / الروشتة</label>
            <textarea id="treatment" rows={3} value={treatment} onChange={(e) => setTreatment(e.target.value)} className={inputClass} />
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-semibold mb-1.5">ملاحظات</label>
            <textarea id="notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={inputClass} />
          </div>

          <div className="flex items-center justify-end border-t border-gray-100 pt-2 dark:border-gray-700">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 transition cursor-pointer shadow-sm"
            >
              {loading ? "جاري الحفظ..." : "حفظ الزيارة"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVisit;