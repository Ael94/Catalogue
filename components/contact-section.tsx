import { ReactNode } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="container-shell py-10 md:py-16">
      <div className="panel rounded-[2rem] p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand-deep)]">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-black text-[var(--steel)] md:text-5xl">
              Parlons de vos besoins en quincaillerie et outillage.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
              Pour une demande de prix, une disponibilité produit ou une sélection adaptée à votre activité, contactez directement notre équipe.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <ContactCard
                icon={<Phone className="h-5 w-5" />}
                label="Téléphone"
                value="+212 6 01 02 03 04"
                href="tel:+212601020304"
              />
              <ContactCard
                icon={<MessageCircle className="h-5 w-5" />}
                label="WhatsApp"
                value="Échanger rapidement"
                href="https://wa.me/212601020304?text=Bonjour%2C%20je%20souhaite%20plus%20d%27informations%20sur%20votre%20catalogue."
              />
              <ContactCard
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                value="contact@quincailleriepro.fr"
                href="mailto:contact@quincailleriepro.fr"
              />
              <ContactCard
                icon={<MapPin className="h-5 w-5" />}
                label="Adresse"
                value="12 rue des Ateliers, Casablanca"
              />
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-[var(--steel)] p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand-soft)]">
              Demander un devis
            </p>
            <h3 className="mt-3 text-3xl font-black">
              Une réponse rapide pour vos besoins professionnels.
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Envoyez votre liste de références, vos quantités ou vos dimensions souhaitées. Nous vous accompagnons pour identifier les bons produits.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href="https://wa.me/212601020304?text=Bonjour%2C%20je%20souhaite%20demander%20un%20devis%20pour%20vos%20produits."
                className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-6 py-4 font-semibold text-white transition hover:bg-[#d18a22]"
              >
                Demander un devis sur WhatsApp
              </a>
              <a
                href="mailto:contact@quincailleriepro.fr?subject=Demande%20de%20devis%20catalogue"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Demander un devis par email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/80 p-5 transition hover:bg-white">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand-deep)]">
        {icon}
      </div>
      <p className="mt-4 text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-1 text-base font-semibold text-[var(--steel)]">{value}</p>
    </div>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return content;
}
