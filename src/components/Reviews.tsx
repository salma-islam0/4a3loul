import { clinic } from "@/lib/clinic";

// القسم ده بيظهر بس لو فيه آراء حقيقية في clinic.reviews
export default function Reviews() {
  if (clinic.reviews.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 pt-20">
      <h2 className="mb-10 text-3xl font-extrabold md:text-4xl">آراء المرضى</h2>

      <div className="grid gap-5 md:grid-cols-3">
        {clinic.reviews.map((r, i) => (
          <figure
            key={i}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-800"
          >
            <blockquote className="text-lg">{r.text}</blockquote>
            <figcaption className="font-bold text-teal-800 dark:text-teal-300">{r.author}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
