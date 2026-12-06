import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { REFUSED_QUOTE, OUTSIDE_MEL } from "@/config/tarifs";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { CallButton } from "@/components/ui/button-variants";
import { MapPin, Phone, Clock } from "lucide-react";
import { PHONE_HREF, PHONE_DISPLAY, GOOGLE_BUSINESS_URL } from "@/config/site";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact serrurier Lille 24/7 | ELM SÉCURITÉ</title>
        <meta 
          name="description" 
          content="Contactez ELM SÉCURITÉ, serrurier à Lille. ☎ 06 21 66 08 67. Disponible 24/7. 143 Rue du Molinel, 59800 Lille. Demande de devis." 
        />
        <link rel="canonical" href="https://serrurier-urgence-lille.fr/contact/" />
      </Helmet>
      <JsonLd />
      
      <div className="min-h-screen bg-background">
        
        <section className="relative py-20 bg-gradient-to-br from-secondary to-primary">
          <div className="container mx-auto px-4 text-secondary-foreground">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">
                Contact serrurier à Lille : dépannage ou devis
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Pour un dépannage urgent, appelez-nous. Pour un projet, préparez votre demande de devis.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <CallButton size="lg" />
                <a href="#demande-devis" className="inline-flex min-h-11 items-center rounded-md border border-current px-4 font-semibold">Demander un devis</a>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Demande de devis */}
            <div id="demande-devis">
              <h2 className="text-3xl font-bold mb-8">Demander un devis</h2>
              <ContactForm />
              <p className="mt-4 text-sm text-muted-foreground">{REFUSED_QUOTE} {OUTSIDE_MEL}</p>
              
              <div className="mt-8 p-6 bg-muted rounded-lg">
                <h3 className="font-bold mb-3">Après votre envoi dans WhatsApp ou par e-mail</h3>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-primary">1.</span>
                    <span>Nous prenons connaissance de votre demande.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-primary">2.</span>
                    <span>Nous revenons vers vous pour préciser le besoin et vérifier les disponibilités.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-primary">3.</span>
                    <span>Nous convenons d’un créneau avec vous si nécessaire.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-primary">4.</span>
                    <span>Devis détaillé avant toute intervention</span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Informations de contact */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Nos coordonnées</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-card p-6 rounded-lg border shadow-card">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Téléphone</h3>
                    <a href={PHONE_HREF} className="text-xl text-primary font-bold hover:underline">
                      {PHONE_DISPLAY}
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      Appel direct pour confirmer le délai
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-card p-6 rounded-lg border shadow-card">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Adresse du Point Fort Fichet</h3>
                    <p className="text-foreground">
                      143 Rue du Molinel<br />
                      59800 Lille
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Zone d'intervention : Lille et toute la MEL
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-card p-6 rounded-lg border shadow-card">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Horaires du dépannage</h3>
                    <p className="text-foreground font-semibold">
                      Disponible 24h/24 et 7j/7
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Pour une visite en magasin, vérifiez les horaires avant de vous déplacer.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-accent/10 border-l-4 border-accent p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-2">Intervention d'urgence</h3>
                <p className="text-muted-foreground">
                  Pour une intervention urgente (porte claquée, serrure cassée, cambriolage), 
                  appelez-nous directement au <a href={PHONE_HREF} className="text-primary font-bold hover:underline">{PHONE_DISPLAY}</a>. 
                  Nous vous confirmons le délai selon l’adresse et la disponibilité.
                </p>
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-xl mb-4">Zone d'intervention</h3>
                <p className="text-muted-foreground mb-3">
                  ELM SÉCURITÉ intervient dans toute la Métropole Européenne de Lille :
                </p>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  Lille Centre, Lille-Sud, Wazemmes, Vauban, Fives, Gambetta, Rue Nationale, 
                  Lomme, Hellemmes, Villeneuve-d'Ascq, Ronchin, La Madeleine, Lambersart, 
                  Mons-en-Barœul, Marcq-en-Barœul, Faches-Thumesnil, Wattignies, Loos, Seclin, 
                  Roubaix, Tourcoing, Wasquehal, Croix, Hem et toutes les communes de la MEL.
                </div>
              </div>
            </div>

          </div>

          {/* Carte Google Maps */}
          <section className="mt-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Nous situer</h2>
            <div className="rounded-lg overflow-hidden border shadow-card">
              <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className="block p-5 text-center font-semibold text-primary underline">
                Voir le 143 rue du Molinel sur Google Maps
              </a>
            </div>
          </section>

          {/* Services proposés */}
          <section className="mt-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Nos services de serrurier</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <Link to="/depannage-serrurerie/" className="bg-card p-5 rounded-lg border text-center shadow-card hover:shadow-elegant hover:border-primary transition-all">
                <h3 className="font-bold mb-2">Dépannage 24/7</h3>
                <p className="text-sm text-muted-foreground">
                  Intervention d'urgence jour et nuit
                </p>
              </Link>
              <Link to="/ouverture-porte/" className="bg-card p-5 rounded-lg border text-center shadow-card hover:shadow-elegant hover:border-primary transition-all">
                <h3 className="font-bold mb-2">Ouverture de porte</h3>
                <p className="text-sm text-muted-foreground">
                  Sans casse si possible
                </p>
              </Link>
              <Link to="/changement-serrure/" className="bg-card p-5 rounded-lg border text-center shadow-card hover:shadow-elegant hover:border-primary transition-all">
                <h3 className="font-bold mb-2">Changement serrure</h3>
                <p className="text-sm text-muted-foreground">
                  Toutes marques et modèles
                </p>
              </Link>
              <Link to="/porte-blindee/" className="bg-card p-5 rounded-lg border text-center shadow-card hover:shadow-elegant hover:border-primary transition-all">
                <h3 className="font-bold mb-2">Porte blindée</h3>
                <p className="text-sm text-muted-foreground">
                  Installation et blindage
                </p>
              </Link>
            </div>
            <h2 className="text-2xl font-bold mb-6 text-center mt-12">Zones d'intervention</h2>
            <p className="text-center text-muted-foreground mb-6">
              Nous intervenons dans toute la Métropole Européenne de Lille. Consultez nos pages par ville :
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/serrurier-lille/" className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                Serrurier Lille
              </Link>
              <Link to="/serrurier-roubaix/" className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                Serrurier Roubaix
              </Link>
              <Link to="/tarifs/" className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                Tarifs
              </Link>
              <Link to="/villes-couvertes/" className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                Toutes les communes
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Contact;
