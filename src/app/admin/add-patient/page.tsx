"use client"
import axios from "axios";
import { div } from "framer-motion/client"
import { useRouter } from "next/navigation";
import { useState } from "react";


const addPatient = () => {
    const router = useRouter()

    const [loading, setLoading] = useState<boolean>(); 
    const [name, setName] = useState("")
    const [phone, setPhone] = useState ("")
    const [age, setAge] = useState ("")
    const [gender, setGender] = useState ("")
    const [conditions, setConditions] = useState ("")
    const [notes, setNotes] = useState ("")
    const [status, setStatus] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);


    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log("Data Sumbitted Successfully")
        try {
            setLoading(true)
            const data =  await axios.post(`/api/patients`, {
                name, 
                phone, 
                age, 
                gender, 
                conditions, 
                notes
            })
            router.replace(`/admin`)
            router.refresh()
        }catch (error: any) {
            console.error("Server 400 details:", error.response?.data);
            setStatus({
                type: "error",
                message: error.response?.data?.message || "بيانات غير صحيحة، راجع الحقول.",
            });
        }finally {
            setLoading(false)
            
        }
    }
    return (
        <>
            <div dir="rtl" className="mx-auto my-6 w-full max-w-2xl px-1 sm:my-8 sm:px-4">
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
                    {/* Header */}
                    <div className="bg-black text-white px-4 py-5 border-b border-gray-800 flex items-center justify-between sm:px-6">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight">
                        إضافة مريض جديد
                        </h2>
                        <p className="text-xs text-gray-400 mt-1">
                        أدخل البيانات الأساسية والتاريخ المرضي للحالة
                        </p>
                    </div>
                    <span className="h-3 w-3 rounded-full bg-teal-700 ring-4 ring-teal-700/20" />
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5 p-4 sm:p-6 md:p-8">
                    {status && (
                        <div
                        className={`p-3.5 rounded-xl text-sm font-medium border ${
                            status.type === "success"
                            ? "bg-teal-50 text-teal-800 border-teal-200 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-200"
                            : "bg-gray-100 text-black border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                        }`}
                        >
                        {status.message}
                        </div>
                    )}

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                        <label className="mb-1.5 block text-sm font-semibold text-black dark:text-gray-100">
                            اسم المريض <span className="text-teal-700">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            required
                            maxLength={80}
                            value={name}
                            onChange={(e)=> setName(e.target.value)}
                            placeholder="مثال: أحمد محمد علي"
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-black placeholder-gray-400 transition focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:bg-gray-800"
                        />
                        </div>

                        <div>
                        <label className="mb-1.5 block text-sm font-semibold text-black dark:text-gray-100">
                            رقم الهاتف <span className="text-teal-700">*</span>
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            required
                            maxLength={20}
                            dir="ltr"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="01012345678"
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-right text-sm text-black placeholder-gray-400 transition focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:bg-gray-800"
                        />
                        </div>
                    </div>

                    {/* Age & Gender */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                        <label className="mb-1.5 block text-sm font-semibold text-black dark:text-gray-100">
                            السن
                        </label>
                        <input
                            type="text"
                            name="age"
                            maxLength={40}
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="مثال: 32 سنة أو 6 شهور"
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-black placeholder-gray-400 transition focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:bg-gray-800"
                        />
                        </div>

                        <div>
                        <label className="mb-1.5 block text-sm font-semibold text-black dark:text-gray-100">
                            النوع
                        </label>
                        <select
                            name="gender"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-black transition focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:focus:bg-gray-800"
                        >
                            <option value="">اختر النوع...</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                        </div>
                    </div>

                    {/* Chronic Conditions */}
                    <div>
                        <label className="mb-1.5 block text-sm font-semibold text-black dark:text-gray-100">
                        الأمراض المزمنة / التاريخ المرضي
                        </label>
                        <input
                        type="text"
                        name="conditions"
                        value={conditions}
                        onChange={(e) => setConditions(e.target.value)}
                        placeholder="مثال: ضغط، سكر، حساسية..."
                        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-black placeholder-gray-400 transition focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:bg-gray-800"
                        />
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="mb-1.5 block text-sm font-semibold text-black dark:text-gray-100">
                        ملاحظات إضافيةو العلاج
                        </label>
                        <textarea
                        name="notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="أي ملاحظات خاصة بالحالة..."
                        className="w-full resize-none rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-black placeholder-gray-400 transition focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 dark:focus:bg-gray-800"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-2 dark:border-gray-700">
                        {/* <button
                        type="button"
                        onClick={() => {
                            setFormData({
                            name: "",
                            phone: "",
                            age: "",
                            gender: "",
                            conditions: "",
                            notes: "",
                            });
                            setStatus(null);
                        }}
                        className="cursor-pointer rounded-xl bg-gray-100 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                        >
                        مسح الحقول
                        </button> */}

                        <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 transition cursor-pointer shadow-sm"
                        >
                        {loading ? "جاري الحفظ..." : "حفظ المريض"}
                        </button>
                    </div>
                    </form>
                </div>
            </div>

        </>
    )
}

export default addPatient