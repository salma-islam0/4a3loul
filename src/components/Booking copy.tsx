import BookingWizard from "./BookingWizard";

export default function Booking() {
  return (
    <section id="booking" className="mx-auto max-w-6xl px-6 pt-20 text-slate-900 dark:text-white">
      <h2 className="mb-2 text-3xl font-extrabold text-gray-900 md:text-4xl dark:text-white">احجز معادك</h2>
      <p className="mb-8 text-lg text-slate-600 dark:text-slate-300">
        من غير حساب ومن غير تعقيد. اختار الميعاد المناسب وهيتأكد فوراً.
      </p>
      <BookingWizard />
    </section>
  );
}
