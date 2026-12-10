
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  const phoneNumber = "91XXXXXXXXXX";

  const message = encodeURIComponent(
    "Hello, I would like to know more about MVN JS & RVR College admissions."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="
        fixed
        bottom-6
        right-6
        z-[999]
        flex
        h-[58px]
        w-[58px]
        items-center
        justify-center
        rounded-full
        bg-[#25D366]
        text-white
        shadow-[0_4px_15px_rgba(0,0,0,0.25)]
        transition-all
        duration-300
        hover:scale-110
        hover:bg-[#20bd5a]
        sm:bottom-8
        sm:right-8
        sm:h-[64px]
        sm:w-[64px]
      "
    >
      <FaWhatsapp size={34} />
    </a>
  );
}
