import { Phone, MessageCircle } from "lucide-react";

const PHONE = "+919999999999";
const WHATSAPP = "919999999999";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello, I want to enquire about your services.")}`}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="h-14 w-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-elegant hover:scale-110 transition-transform animate-pulse-ring"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={`tel:${PHONE}`}
        aria-label="Call"
        className="h-14 w-14 rounded-full bg-hero text-white grid place-items-center shadow-elegant hover:scale-110 transition-transform"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
