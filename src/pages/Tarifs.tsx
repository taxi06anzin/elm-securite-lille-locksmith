import { OPENING_RATE_ROWS, formatOpeningRate, DAY_HOURS, AFTER_HOURS, LILLE_INCLUSIONS, MEL_TRAVEL_RULE, OUTSIDE_MEL, REFUSED_QUOTE, BILLING_RULE, MEL_CLOSED_TOTAL, CLOSED_DOOR_ANSWER } from "@/config/tarifs";
import { Helmet } from "react-helmet";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import FAQ from "@/components/FAQ";
import { CallButton } from "@/components/ui/button-variants";
import { Euro, Clock, Shield, CheckCircle } from "lucide-react";

const faqTarifs = [
  { question: "Quel est le prix d’une ouverture de porte claquée à Lille ?", answer: CLOSED_DOOR_ANSWER },
  { question: "Quels horaires s’appliquent aux forfaits ?", answer: `Jour : ${DAY_HOURS}. Nuit et jours spéciaux : ${AFTER_HOURS}. Le tarif de cette seconde colonne ne se cumule pas avec un autre supplément horaire.` },
  { question: "Le déplacement est-il inclus ?", answer: `${LILLE_INCLUSIONS} ${MEL_TRAVEL_RULE} ${OUTSIDE_MEL}` },
  { question: "Dois-je payer si je refuse le devis ?", answer: REFUSED_QUOTE },
  { question: "Combien coûte un remplacement de serrure ou de cylindre ?", answer: "Le prix est sur devis : il dépend du modèle, des pièces et des travaux à réaliser. Aucun remplacement n’est réalisé sans votre accord." },
  { question: "L’assurance rembourse-t-elle le serrurier ?", answer: "Cela dépend de votre contrat. Si possible, contactez votre assistance avant de faire intervenir un serrurier. Une facture détaillée vous sera remise." },
];

const Tarifs = () => {
  const garanties = [
    "Devis gratuit et détaillé avant toute intervention",
    "Pas de frais cachés, tarifs annoncés à l'avance",
    "Paiement après intervention seulement",
    "Garantie sur toutes nos prestations",
    "Facture détaillée remise après travaux",
    "Matériel de qualité professionnelle"
  ];

  return (
    <>
      <Helmet>
        <title>Tarifs Serrurier Lille - Prix Transparents | ELM SÉCURITÉ</title>
        <meta 
          name="description" 
          content={CLOSED_DOOR_ANSWER} 
        />
        <link rel="canonical" href="https://serrurier-urgence-lille.fr/tarifs/" />
      </Helmet>
      <JsonLd />
      
      <div className="min-h-screen bg-background">
        
        <section className="relative py-20 bg-gradient-to-br from-secondary to-primary">
          <div className="container mx-auto px-4 text-secondary-foreground">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">
                Tarifs serrurier Lille – Prix annoncés avant intervention
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Forfaits TTC pour l’ouverture de porte à Lille, Lomme et Hellemmes. Deux créneaux, pas de cumul de majorations.
              </p>
              <CallButton size="lg" />
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4">
          <section className="py-16">
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              <div className="text-center p-6 bg-card border rounded-lg shadow-card">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Euro className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Prix fixes</h3>
                <p className="text-sm text-muted-foreground">
                  Tarifs annoncés à l'avance, pas de surprise
                </p>
              </div>

              <div className="text-center p-6 bg-card border rounded-lg shadow-card">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Devis gratuit</h3>
                <p className="text-sm text-muted-foreground">
                  Établi gratuitement avant intervention
                </p>
              </div>

              <div className="text-center p-6 bg-card border rounded-lg shadow-card">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Déplacement inclus</h3>
                <p className="text-sm text-muted-foreground">
                  Inclus à Lille, Lomme et Hellemmes
                </p>
              </div>
            </div>

            <div className="max-w-5xl mx-auto">
              <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
                {LILLE_INCLUSIONS} Le prix total est confirmé dans un devis écrit avant toute intervention.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-center">
                Forfaits ouverture de porte : Lille, Lomme et Hellemmes (TTC)
              </h2>
              <div className="bg-card border rounded-lg shadow-card overflow-hidden mb-10">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm sm:text-base">
                    <thead className="bg-primary text-primary-foreground">
                      <tr>
                        <th className="px-2.5 py-3 sm:px-6 sm:py-4 text-left font-bold">Prestation</th>
                        <th className="px-2.5 py-3 sm:px-6 sm:py-4 text-left font-bold">Jour</th>
                        <th className="px-2.5 py-3 sm:px-6 sm:py-4 text-left font-bold">Nuit, dim. et fériés</th>
                      </tr>
                    </thead>
                    <tbody>
                      {OPENING_RATE_ROWS.map((row, index) => (
                        <tr key={index} className={index % 2 === 0 ? "bg-muted/50" : ""}>
                          <td className="px-2.5 py-3 sm:px-6 sm:py-4 font-medium">{row.label}</td>
                          <td className="px-2.5 py-3 sm:px-6 sm:py-4 text-primary font-bold">{formatOpeningRate(row, "day")}</td>
                          <td className="px-2.5 py-3 sm:px-6 sm:py-4 text-primary font-bold">{formatOpeningRate(row, "afterHours")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3 rounded-lg bg-muted p-5 text-sm" aria-label="Conditions des forfaits">
                <p><strong>Jour :</strong> {DAY_HOURS}.</p>
                <p><strong>Nuit, dimanche et jours fériés :</strong> {AFTER_HOURS}. Pas de cumul.</p>
                <p><strong>Autres communes de la MEL :</strong> {MEL_TRAVEL_RULE} {MEL_CLOSED_TOTAL}</p>
                <p><strong>Hors MEL :</strong> {OUTSIDE_MEL}</p>
                <p><strong>Devis refusé :</strong> {REFUSED_QUOTE}</p>
                <p>{BILLING_RULE}</p>
                <p><strong>Sur devis :</strong> changement de cylindre ou de serrure, réparation, sécurisation et installation d’une porte blindée. Les éventuelles pièces figurent au devis.</p>
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted -mx-4 px-4 md:mx-0 md:rounded-lg">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-12 text-center">
                Nos garanties tarifaires
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                {garanties.map((garantie, index) => (
                  <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{garantie}</span>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <h3 className="font-bold text-xl mb-4">
                  Pourquoi nos tarifs sont-ils compétitifs ?
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                  Chez ELM SÉCURITÉ, nous croyons en la transparence totale. Pas d'intermédiaires, 
                  pas de frais cachés : vous payez uniquement le service rendu avec un matériel de qualité 
                  professionnelle. Notre objectif est de vous offrir le meilleur rapport qualité-prix 
                  pour tous vos besoins serrurier à Lille.
                </p>
                <CallButton size="lg" />
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-center">
                Comment sont calculés nos tarifs ?
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-card p-6 rounded-lg border shadow-card">
                  <div className="text-4xl font-bold text-primary mb-2">1</div>
                  <h3 className="font-bold mb-2">Diagnostic</h3>
                  <p className="text-sm text-muted-foreground">
                    Évaluation du problème et de la solution adaptée sur place
                  </p>
                </div>

                <div className="bg-card p-6 rounded-lg border shadow-card">
                  <div className="text-4xl font-bold text-primary mb-2">2</div>
                  <h3 className="font-bold mb-2">Devis gratuit</h3>
                  <p className="text-sm text-muted-foreground">
                    Présentation du tarif fixe incluant main d'œuvre et matériel
                  </p>
                </div>

                <div className="bg-card p-6 rounded-lg border shadow-card">
                  <div className="text-4xl font-bold text-primary mb-2">3</div>
                  <h3 className="font-bold mb-2">Intervention</h3>
                  <p className="text-sm text-muted-foreground">
                    Réalisation des travaux après votre accord, paiement à la fin
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted -mx-4 px-4 md:mx-0 md:rounded-lg">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Questions fréquentes sur nos tarifs
              </h2>
              <FAQ items={faqTarifs} />
            </div>
          </section>

          <section id="contact" className="py-16">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Demander un devis gratuit
              </h2>
              <ContactForm />
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Tarifs;
