import BookingWizard from "./BookingWizard";

export default function Booking() {
  return (
    <section id="booking" className="mx-auto w-full max-w-6xl px-1 pt-12 text-slate-900 sm:px-2 sm:pt-16 md:pt-20 dark:text-white">
      <h2 className="mb-2 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl dark:text-white">احجز معادك</h2>
      <p className="mb-6 text-base leading-relaxed text-slate-600 sm:mb-8 sm:text-lg dark:text-slate-300">
        من غير حساب ومن غير تعقيد. اختار الميعاد المناسب وهيتأكد فوراً.
      </p>
      <BookingWizard />
    </section>
  );
}
