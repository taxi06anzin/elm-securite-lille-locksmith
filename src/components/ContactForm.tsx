import { useId, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { PHONE_HREF, PHONE_DISPLAY, CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/config/site";

const projectNotes: Record<string, string> = {
  "/porte-blindee": "Installation ou blindage de porte",
  "/fichet-lille": "Projet Point Fort Fichet",
  "/serrure-a2p-3-points-lille": "Installation d’une serrure A2P ou multipoints",
  "/changement-serrure": "Remplacement d’une serrure",
};
const options = ["Devis ou travaux programmés", "Dépannage", "Autre demande"];
const tidy = (s: string) => s.trim();

const ContactForm = () => {
  const id = useId();
  const { pathname } = useLocation();
  const context = projectNotes[pathname.replace(/\/$/, "")];
  const [sendLink, setSendLink] = useState("");
  const [error, setError] = useState("");
  const phoneRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => tidy(String(data.get(key) ?? ""));
    const phone = get("phone").replace(/[\s().-]/g, "");
    if (!/^(?:0[1-9]\d{8}|\+[1-9]\d{7,14}|00[1-9]\d{7,14})$/.test(phone)) {
      setError("Saisissez un numéro valide, par exemple 06 12 34 56 78 ou +33 6 12 34 56 78.");
      phoneRef.current?.focus();
      return;
    }
    const message = [
      "Bonjour ELM Sécurité,",
      "Motif : " + get("reason"),
      ...(context ? ["Prestation : " + context] : []),
      "Téléphone : " + get("phone"),
      ...(get("city") ? ["Commune ou code postal : " + get("city")] : []),
      ...(get("message") ? ["Précisions : " + get("message")] : []),
    ].join("\n");
    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
    setError("");
    setSendLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form method="post" onSubmit={handleSubmit} onChange={() => { setError(""); setSendLink(""); }}
      aria-describedby={id + "-help"} className="space-y-4 rounded-lg border bg-card p-4 shadow-card sm:p-6">
      <p id={id + "-help"} className="text-sm text-muted-foreground">
        Ce formulaire prépare un message pour WhatsApp, sans l’envoyer. Vous pourrez le relire,
        y joindre une photo et l’envoyer dans WhatsApp. Le rendez-vous est confirmé uniquement par ELM Sécurité.
      </p>
      <div>
        <Label htmlFor={id + "-reason"}>Motif de la demande</Label>
        <select id={id + "-reason"} name="reason" className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-base">
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div>
        <Label htmlFor={id + "-phone"}>Téléphone (obligatoire)</Label>
        <Input ref={phoneRef} id={id + "-phone"} name="phone" type="tel" inputMode="tel"
          autoComplete="tel" required maxLength={29} placeholder="06 12 34 56 78"
          aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : undefined} />
        {error && <p id={id + "-error"} role="alert" className="mt-1 text-sm text-destructive">{error}</p>}
      </div>
      <div>
        <Label htmlFor={id + "-city"}>Commune ou code postal (facultatif)</Label>
        <Input id={id + "-city"} name="city" autoComplete="address-level2" maxLength={80} />
      </div>
      <div>
        <Label htmlFor={id + "-message"}>Votre besoin (facultatif)</Label>
        <Textarea id={id + "-message"} name="message" rows={3} maxLength={600}
          placeholder="Ex. devis pour remplacer une serrure" />
      </div>
      <p className="text-xs text-muted-foreground">
        Les informations saisies sont incluses dans le brouillon ouvert dans WhatsApp. N’indiquez pas de code d’accès, d’adresse précise ni de document personnel à ce stade.
      </p>
      <Button type="submit" className="min-h-11 w-full whitespace-normal text-center">
        Préparer le message WhatsApp
      </Button>
      <div aria-live="polite">
        {sendLink && <p className="text-sm">
          Rien n’a été envoyé depuis le site. Si l’ouverture a échoué,{" "}
          <a href={sendLink} target="_blank" rel="noopener noreferrer" className="text-primary underline">ouvrez le brouillon WhatsApp</a>.
        </p>}
      </div>
      <p className="text-sm">
        <a href={PHONE_HREF} className="font-semibold text-primary underline">Appeler le {PHONE_DISPLAY}</a>
        {" · "}
        <a href={"mailto:" + CONTACT_EMAIL} className="font-semibold text-primary underline">Écrire par e-mail</a>
      </p>
    </form>
  );
};
export default ContactForm;
