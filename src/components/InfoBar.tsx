import { clinic } from "@/lib/clinic";
import { ClockIcon, PinIcon, PhoneIcon } from "./icons";

export default function InfoBar() {
  const items = [
    { icon: ClockIcon, title: "مواعيد العمل", text: clinic.hours },
    { icon: PinIcon, title: "العنوان", text: clinic.address },
    { icon: PhoneIcon, title: "للحجز والاستفسار", text: clinic.phone, ltr: true },
  ];

  return (
    <section className="relative mx-auto -mt-9 max-w-6xl px-6">
      <div className="grid gap-6 rounded-2xl bg-teal-700 p-7 text-white md:grid-cols-3 md:gap-10 md:px-8">
        {items.map(({ icon: Icon, title, text, ltr }) => (
          <div key={title} className="flex items-center gap-4">
            <Icon className="h-8 w-8 shrink-0" />
            <div>
              <div className="text-lg font-bold">{title}</div>
              <div dir={ltr ? "ltr" : undefined} className={ltr ? "text-right" : undefined}>
                {text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
