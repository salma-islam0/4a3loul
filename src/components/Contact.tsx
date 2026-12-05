import { clinic } from "@/lib/clinic";
import { PinIcon } from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-20 pt-20">
      <div className="grid gap-10 rounded-3xl bg-teal-800 p-8 text-white md:grid-cols-2 md:p-10">
        <div className="flex flex-col justify-center gap-4 text-lg">
          <h2 className="text-3xl font-extrabold">تشرفنا في العيادة</h2>
          <a
            href="https://www.google.com/maps?q=30.8870767,30.6725498&z=19"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 underline-offset-4 hover:underline"
          >
            <PinIcon className="mt-1 h-5 w-5 shrink-0" />
            <span>{clinic.address}</span>
          </a>
          <p>{clinic.hours}</p>
          <p dir="ltr" className="text-right">{clinic.phone}</p>

          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${clinic.whatsapp}`}
              className="inline-flex min-h-13 items-center rounded-xl bg-white px-7 font-bold text-teal-800 hover:bg-teal-50"
            >
              واتساب
            </a>
            <a
              href={`tel:+${clinic.whatsapp}`}
              className="inline-flex min-h-13 items-center rounded-xl border-2 border-white px-7 font-bold hover:bg-white/10"
            >
              اتصال
            </a>
          </div>
        </div>

        {clinic.mapEmbedUrl ? (
          <iframe
            src={clinic.mapEmbedUrl}
            title="موقع العيادة على الخريطة"
            loading="lazy"
            className="min-h-72 w-full rounded-2xl border-0"
          />
        ) : (
          <div className="flex min-h-72 items-center justify-center rounded-2xl bg-teal-50 p-4 text-center font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">
            [خريطة جوجل هنا: حطي الرابط في mapEmbedUrl]
          </div>
        )}
      </div>
    </section>
  );
}
