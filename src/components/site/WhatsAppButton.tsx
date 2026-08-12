import { whatsappLink } from "@/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CloudWings Aviation on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] shadow-lift transition-transform duration-200 hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
      <svg viewBox="0 0 24 24" className="relative size-7 fill-white" aria-hidden="true">
        <path d="M17.47 14.38c-.29-.15-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.15-.19.29-.74.94-.9 1.13-.17.19-.33.21-.62.07-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.71-1.6-2-.17-.29-.02-.44.13-.59.13-.13.29-.34.43-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.14-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.03 2.76 1.17 2.95c.15.19 2.03 3.1 4.92 4.35.69.3 1.22.47 1.64.61.69.22 1.32.19 1.81.12.55-.08 1.7-.69 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.34M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.37 9.37 0 0 1-1.44-5A9.42 9.42 0 0 1 18.7 5.42a9.35 9.35 0 0 1 2.76 6.66 9.42 9.42 0 0 1-9.41 9.42M20.13 3.99A11.32 11.32 0 0 0 12.05.66C5.8.66.72 5.74.72 11.99c0 2 .52 3.95 1.52 5.67L.63 23.34l5.83-1.53a11.3 11.3 0 0 0 5.59 1.43h.01c6.24 0 11.32-5.08 11.33-11.33a11.26 11.26 0 0 0-3.26-7.92" />
      </svg>
    </a>
  );
}
