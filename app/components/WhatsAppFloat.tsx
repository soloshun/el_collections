import { SITE, waLink } from "../site";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink(`Hello ${SITE.name}, I'd like to place an order.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-[#1c7064] py-3 pl-3 pr-4 text-cream shadow-[0_10px_30px_rgba(8,49,44,0.35)] ring-1 ring-white/10 transition-all duration-300 hover:bg-teal-900 hover:shadow-[0_14px_40px_rgba(8,49,44,0.45)]"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
        <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden>
          <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.114.553 4.18 1.605 6.004L4 29l8.18-1.57a11.93 11.93 0 0 0 3.824.63h.004C22.625 28.06 28 22.676 28 16.055 28 9.434 22.625 3 16.004 3Zm0 21.84h-.004a9.9 9.9 0 0 1-3.46-.64l-.249-.1-4.852.93.967-4.73-.162-.257a9.86 9.86 0 0 1-1.512-5.79c0-5.46 4.45-9.91 9.92-9.91 2.648 0 5.137 1.032 7.012 2.907a9.84 9.84 0 0 1 2.906 7.012c0 5.46-4.453 9.91-9.93 9.91Zm5.445-7.42c-.297-.15-1.758-.867-2.031-.967-.273-.099-.472-.148-.672.15-.198.297-.77.966-.944 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.074-.149-.671-1.611-.92-2.207-.242-.58-.487-.501-.671-.51l-.572-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.478 0 1.461 1.065 2.873 1.213 3.07.149.199 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.29.173-1.413-.074-.124-.272-.198-.57-.347Z" />
        </svg>
      </span>
      <span className="hidden text-sm font-medium tracking-wide sm:block">
        Order on WhatsApp
      </span>
    </a>
  );
}
