// Central brand / contact configuration
export const SITE = {
  name: "EJ Collections",
  tagline: "Resin Crafts · Beaded Bags · Ankara & More",
  // 0558818596 → Ghana (+233)
  whatsappNumber: "233558818596",
  whatsappDisplay: "+233 55 881 8596",
  instagram: "https://instagram.com/ejcollections",
  facebook: "https://facebook.com/ejcollection7",
  tiktok: "https://tiktok.com/@ejcollections",
} as const;

export function waLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
