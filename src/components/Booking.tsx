"use client";

import { useState } from "react";
import { clinic } from "@/lib/clinic";

const steps = [
  { title: "املي بياناتك", text: "الاسم ورقم الموبايل واليوم المناسب ليك." },
  { title: "هنتواصل معاك", text: "فريق العيادة بيكلمك لتأكيد الميعاد." },
  { title: "تعالى في ميعادك", text: "من غير انتظار طويل." },
];

const inputClass =
  "min-h-13 w-full rounded-xl border border-slate-400 bg-white px-4 text-base focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/30 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400";

export default function Booking() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [day, setDay] = useState("");

  // الفورم بيفتح واتساب برسالة جاهزة. شغال من غير backend.
  // لما تحبي تبعتيه على إيميل، بدّلي الدالة دي بـ Server Action أو API route.
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = [
      "السلام عليكم، عايز/ة أحجز كشف.",
      `الاسم: ${name}`,
      `الموبايل: ${phone}`,
      `اليوم المفضل: ${day}`,
    ].join("\n");
    window.open(
      `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section id="booking" className="mx-auto max-w-6xl px-6 pt-20">
      <h2 className="mb-2 text-3xl font-extrabold md:text-4xl">احجز في 3 خطوات</h2>
      <p className="mb-10 text-lg text-slate-600 dark:text-slate-300">من غير حساب ومن غير تعقيد.</p>

      <ol className="mb-8 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xl font-extrabold text-white">
              {i + 1}
            </span>
            <div>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="text-slate-600 dark:text-slate-300">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <form
        onSubmit={handleSubmit}
        className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-8 text-slate-900 md:grid-cols-3 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="f-name" className="font-bold">الاسم</label>
          <input
            id="f-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اسمك بالكامل"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="f-phone" className="font-bold">رقم الموبايل</label>
          <input
            id="f-phone"
            required
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01xxxxxxxxx"
            className={`${inputClass} text-right`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="f-day" className="font-bold">اليوم المفضل</label>
          <input
            id="f-day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            placeholder="مثلاً: السبت أو الاتنين"
            className={inputClass}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 md:col-span-3">
          <button
            type="submit"
            className="min-h-13 rounded-xl bg-teal-700 px-10 text-lg font-bold text-white hover:bg-teal-800"
          >
            أرسل طلب الحجز
          </button>
          <span className="text-sm text-slate-600 dark:text-slate-300">
            هيفتح واتساب برسالة جاهزة لتأكيد الحجز.
          </span>
        </div>
      </form>
    </section>
  );
}
