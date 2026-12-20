"use client";

import { useCallback, useEffect, useState } from "react";
import { clinic } from "@/lib/clinic";
import { CheckIcon } from "./icons";

type Slot = { time: string; available: boolean };
type Day = { date: string; slots: Slot[] };
type Booking = { id: string; date: string; time: string; emailed?: boolean };

const ERRORS: Record<string, string> = {
  taken: "الميعاد ده اتحجز حالاً. اختار ميعاد تاني.",
  duplicate:
    "عندك حجز بالفعل في اليوم ده بنفس رقم الموبايل. لو عايز تغيّره كلمنا على واتساب.",
  invalid_name: "اكتب اسمك بشكل صحيح.",
  invalid_phone: "رقم الموبايل لازم يكون رقم مصري صحيح (01xxxxxxxxx).",
  invalid_email: "الإيميل مش مكتوب صح.",
  invalid_slot: "الميعاد ده مش متاح. اختار ميعاد تاني.",
  busy: "الضغط عالي دلوقتي، جرّب تاني بعد لحظات.",
};
const GENERIC_ERROR = "حصلت مشكلة. جرّب تاني أو كلمنا على واتساب.";

const PHONE_RE = /^01[0125]\d{8}$/;
const toLatin = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

const parseDate = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const fmtWeekdayShort = new Intl.DateTimeFormat("ar-EG", { weekday: "short" });
const fmtDayNum = new Intl.DateTimeFormat("ar-EG", { day: "numeric" });
const fmtMonth = new Intl.DateTimeFormat("ar-EG", { month: "long" });
const fmtFull = new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long" });
const fmtTimeIntl = new Intl.DateTimeFormat("ar-EG", { hour: "numeric", minute: "2-digit", hour12: true });
const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return fmtTimeIntl.format(new Date(2000, 0, 1, h, m));
};

const inputClass =
  "min-h-13 w-full rounded-xl border border-slate-400 bg-white px-4 text-base focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/30 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400";

const STEPS = ["بياناتك", "الميعاد", "التأكيد"];

export default function BookingWizard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // الخطوة 1
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  // الخطوة 2
  const [days, setDays] = useState<Day[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);

  const loadSlots = useCallback(async () => {
    try {
      const res = await fetch("/api/slots", { cache: "no-store" });
      const data = await res.json();
      if (!data.ok) throw new Error("load failed");
      const list: Day[] = data.days;
      setDays(list);
      setLoadError(false);
      setDate((prev) =>
        list.some((d) => d.date === prev)
          ? prev
          : list.find((d) => d.slots.some((s) => s.available))?.date ?? list[0]?.date ?? ""
      );
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  function reload() {
    setLoading(true);
    loadSlots();
  }

  function submitDetails(e: React.FormEvent) {
    e.preventDefault();
    const cleanPhone = toLatin(phone).replace(/[\s-]/g, "");
    if (name.trim().length < 2) return setError(ERRORS.invalid_name);
    if (!PHONE_RE.test(cleanPhone)) return setError(ERRORS.invalid_phone);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError(ERRORS.invalid_email);
    setError("");
    setStep(2);
  }

  async function confirm() {
    if (!date || !time) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: toLatin(phone).replace(/[\s-]/g, ""),
          email,
          notes,
          date,
          time,
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (data.ok) {
        setBooking(data.booking);
        setStep(3);
        return;
      }

      setError(ERRORS[data.error] ?? GENERIC_ERROR);
      if (data.error === "taken" || data.error === "invalid_slot") {
        setTime("");
        loadSlots(); // نحدّث المواعيد عشان يشوف المتاح فعلاً
      }
      if (["invalid_name", "invalid_phone", "invalid_email"].includes(data.error)) setStep(1);
    } catch {
      setError(GENERIC_ERROR);
    } finally {
      setSubmitting(false);
    }
  }

  const currentDay = days.find((d) => d.date === date);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      {/* شريط الخطوات */}
      <ol className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-center text-xs font-bold sm:text-sm md:text-base dark:border-slate-700 dark:bg-slate-800">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <li
              key={label}
              aria-current={active ? "step" : undefined}
              className={`flex min-w-0 items-center justify-center gap-1 px-1 py-3 sm:gap-2 sm:px-2 sm:py-4 ${
                active ? "text-teal-800 dark:text-teal-300" : done ? "text-teal-700 dark:text-teal-400" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm sm:h-8 sm:w-8 ${
                  active || done ? "bg-teal-700 text-white" : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                }`}
              >
                {done ? <CheckIcon className="h-4 w-4" /> : n}
              </span>
              {label}
            </li>
          );
        })}
      </ol>

      <div className="p-4 sm:p-6 md:p-8">
        {error && (
          <p role="alert" className="mb-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
            {error}
          </p>
        )}

        {/* الخطوة 1: البيانات */}
        {step === 1 && (
          <form onSubmit={submitDetails} className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="b-name" className="font-bold">الاسم</label>
              <input
                id="b-name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="اسمك بالكامل"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="b-phone" className="font-bold">رقم الموبايل</label>
              <input
                id="b-phone"
                required
                type="tel"
                dir="ltr"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01xxxxxxxxx"
                className={`${inputClass} text-right`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="b-email" className="font-bold">
                الإيميل <span className="font-normal text-slate-600 dark:text-slate-300">(اختياري، عشان يوصلك تأكيد)</span>
              </label>
              <input
                id="b-email"
                type="email"
                dir="ltr"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className={`${inputClass} text-right`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="b-notes" className="font-bold">
                ملاحظات <span className="font-normal text-slate-600 dark:text-slate-300">(اختياري)</span>
              </label>
              <input
                id="b-notes"
                value={notes}
                maxLength={300}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="سبب الزيارة باختصار"
                className={inputClass}
              />
            </div>

            {/* honeypot: مخفي عن المستخدم، البوتات بتملاه */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="b-website">Website</label>
              <input
                id="b-website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="min-h-13 rounded-xl bg-teal-700 px-10 text-lg font-bold text-white hover:bg-teal-800"
              >
                التالي: اختيار الميعاد
              </button>
            </div>
          </form>
        )}

        {/* الخطوة 2: اليوم والميعاد */}
        {step === 2 && (
          <div className="flex flex-col gap-6">
            {loading && <p className="py-10 text-center text-slate-600 dark:text-slate-300">جاري تحميل المواعيد المتاحة...</p>}

            {!loading && loadError && (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <p className="text-slate-700 dark:text-slate-200">مقدرناش نحمّل المواعيد دلوقتي.</p>
                <button
                  type="button"
                  onClick={reload}
                  className="min-h-12 rounded-xl border-2 border-teal-700 px-6 font-bold text-teal-800 hover:bg-teal-50 dark:border-teal-400 dark:text-teal-300 dark:hover:bg-slate-800"
                >
                  حاول تاني
                </button>
              </div>
            )}

            {!loading && !loadError && days.length === 0 && (
              <p className="py-10 text-center text-slate-700 dark:text-slate-200">
                مفيش مواعيد متاحة حالياً. كلمنا على واتساب وهنحجزلك.
              </p>
            )}

            {!loading && !loadError && days.length > 0 && (
              <>
                <div>
                  <h3 className="mb-3 font-bold text-teal-800 dark:text-teal-300">اليوم</h3>
                  <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                    {days.map((d) => {
                      const dt = parseDate(d.date);
                      const selected = d.date === date;
                      const full = !d.slots.some((s) => s.available);
                      return (
                        <button
                          key={d.date}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setDate(d.date);
                            setTime("");
                            setError("");
                          }}
                          className={`flex min-h-20 w-full flex-col items-center justify-center rounded-2xl border-2 px-1 py-2 sm:w-24 sm:px-2 ${
                            selected
                              ? "border-teal-700 bg-teal-700 text-white"
                              : "border-slate-300 bg-white text-slate-900 hover:border-teal-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                          }`}
                        >
                          <span className="text-sm font-semibold">{fmtWeekdayShort.format(dt)}</span>
                          <span className="text-2xl font-extrabold leading-tight">{fmtDayNum.format(dt)}</span>
                          <span className="text-sm">{full ? "مكتمل" : fmtMonth.format(dt)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 font-bold text-teal-800 dark:text-teal-300">الميعاد</h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {currentDay?.slots.map((s) => {
                      const selected = s.time === time;
                      return (
                        <button
                          key={s.time}
                          type="button"
                          disabled={!s.available}
                          aria-pressed={selected}
                          onClick={() => {
                            setTime(s.time);
                            setError("");
                          }}
                          className={`min-h-12 rounded-xl border px-3 font-semibold ${
                            !s.available
                              ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-500 line-through dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                              : selected
                                ? "border-teal-700 bg-teal-700 text-white"
                                : "border-slate-300 bg-white hover:border-teal-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                          }`}
                        >
                          {fmtTime(s.time)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* ملخص الحجز */}
            <div className="flex flex-col gap-4 rounded-2xl bg-slate-900 p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0">
                <div className="text-sm text-slate-300">حجزك</div>
                <div className="break-words text-base font-bold sm:text-lg">
                  {date && time ? `${fmtFull.format(parseDate(date))} · ${fmtTime(time)}` : "لسه ماختارتش ميعاد"}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setStep(1);
                  }}
                  className="min-h-12 rounded-xl border border-slate-500 px-3 font-bold hover:bg-white/10 sm:px-6"
                >
                  رجوع
                </button>
                <button
                  type="button"
                  disabled={!date || !time || submitting}
                  onClick={confirm}
                  className="min-h-12 rounded-xl bg-teal-500 px-3 font-bold text-slate-950 hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-50 sm:px-8"
                >
                  {submitting ? "جاري الحجز..." : "تأكيد الحجز"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* الخطوة 3: التأكيد */}
        {step === 3 && booking && (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-700 text-white">
              <CheckIcon className="h-8 w-8" />
            </span>
            <h3 className="text-2xl font-extrabold">تم تأكيد حجزك</h3>
            <p className="text-lg">
              {fmtFull.format(parseDate(booking.date))} · الساعة {fmtTime(booking.time)}
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              كود الحجز: <span className="font-bold text-slate-900 dark:text-white">{booking.id}</span>
            </p>
            {booking.emailed && <p className="text-slate-600 dark:text-slate-300">بعتنالك رسالة تأكيد على الإيميل.</p>}
            <p className="max-w-md text-slate-600 dark:text-slate-300">
              العنوان: {clinic.address}. لو محتاج تغيّر الميعاد أو تلغيه كلمنا قبلها.
            </p>
            <a
              href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
                `السلام عليكم، أنا ${name}. حجزت ${fmtFull.format(parseDate(booking.date))} الساعة ${fmtTime(booking.time)} (كود ${booking.id}).`
              )}`}
              className="inline-flex min-h-12 items-center rounded-xl border-2 border-teal-700 px-6 font-bold text-teal-800 hover:bg-teal-50 dark:border-teal-400 dark:text-teal-300 dark:hover:bg-slate-800"
            >
              ابعت تفاصيل الحجز على واتساب العيادة
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
