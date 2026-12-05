import { clinic } from "@/lib/clinic";
import { ChatIcon } from "./icons";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${clinic.whatsapp}`}
      aria-label="كلمنا على واتساب"
      className="fixed bottom-6 left-6 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg hover:bg-teal-800"
    >
      <ChatIcon className="h-7 w-7" />
    </a>
  );
}
