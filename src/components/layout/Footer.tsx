import { business } from "@/data/business";
import { whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer id="contato" className="bg-vinho text-creme">
      <div className="wrap text-center">
        <p className="font-titulo text-2xl">{business.slogan}</p>
        <p className="mt-3">Aceitamos {business.payments.join(" e ")}.</p>
        <a className="link" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp (83) 98725-1218</a>
        <a className="link" href={business.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram @bravaburger23</a>
      </div>
    </footer>
  );
}
