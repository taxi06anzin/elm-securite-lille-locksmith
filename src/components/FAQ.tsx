import { Helmet } from "react-helmet";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items?: FAQItem[];
}

const defaultFAQItems: FAQItem[] = [
  {
    question: "Quel est le prix d'une ouverture de porte à Lille ?",
    answer: "Le tarif pour une ouverture de porte à Lille commence à partir de 89€ TTC en journée. Ce prix inclut le déplacement, le diagnostic et l'ouverture sans casse si possible. Pour une intervention de nuit, week-end ou jour férié, des frais supplémentaires peuvent s'appliquer. Un devis gratuit vous est systématiquement proposé avant toute intervention."
  },
  {
    question: "Intervenez-vous la nuit et le dimanche ?",
    answer: "Oui, notre serrurier est disponible 24h/24 et 7j/7 à Lille et dans toute la MEL (59000, 59800, 59260). Nous intervenons également les week-ends, jours fériés et durant la nuit pour toutes vos urgences : porte claquée, clé perdue, serrure bloquée."
  },
  {
    question: "Quel délai pour une intervention d'urgence ?",
    answer: "Notre serrurier intervient en 20 à 30 minutes maximum à Lille et dans les communes de la Métropole Européenne de Lille. Dès votre appel au 06 21 66 08 67, nous organisons un déplacement immédiat pour résoudre votre problème de serrure dans les plus brefs délais."
  },
  {
    question: "Couvrez-vous tous les quartiers de Lille ?",
    answer: "Oui, nous intervenons dans tous les quartiers de Lille : Centre, Vieux-Lille, Wazemmes, Fives, Vauban-Esquermes, Bois-Blancs, Moulins, Lille-Sud, Saint-Maurice Pellevoisin. Nous couvrons également toutes les communes de la MEL : Roubaix, Tourcoing, Villeneuve-d'Ascq, Marcq-en-Barœul, Lomme, La Madeleine, Lambersart, et bien d'autres."
  },
  {
    question: "Acceptez-vous les paiements par carte ?",
    answer: "Oui, nous acceptons tous les modes de paiement : espèces, chèque et carte bancaire. Le paiement s'effectue après l'intervention et la validation du devis. Aucun acompte n'est demandé avant notre arrivée sur place."
  }
];

const FAQ = ({ items = defaultFAQItems }: FAQProps) => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>
      
      <div className="space-y-4">
        {items.map((item, index) => (
          <details key={index} className="group overflow-hidden rounded-lg border bg-card shadow-card">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-lg font-bold hover:bg-muted/50 [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-6 pb-4 text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
};

export default FAQ;
