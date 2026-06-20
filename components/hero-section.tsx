import { ArrowRight, PackageCheck, ShieldCheck, Truck } from "lucide-react";

export function HeroSection() {
  return (
    <section id="accueil" className="container-shell py-10 md:py-16">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="panel rounded-[2rem] p-8 md:p-12">
          <p className="mb-4 inline-flex rounded-full border border-[var(--line)] bg-[var(--brand-soft)] px-4 py-2 text-sm font-semibold text-[var(--brand-deep)]">
            Fournisseur professionnel pour ateliers, artisans et chantiers
          </p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-[var(--steel)] md:text-6xl">
            Catalogue professionnel de visserie, outillage et accessoires techniques.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Découvrez une sélection claire et rapide de vis, tournevis, chevilles, forets et accessoires pour les besoins des professionnels du bâtiment, des ateliers et de la maintenance.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#catalogue"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--brand-deep)]"
            >
              Voir le catalogue
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[var(--line)] px-6 py-3 font-semibold text-[var(--steel)] transition hover:bg-white"
            >
              Contacter le fournisseur
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="panel rounded-[2rem] p-6">
            <PackageCheck className="h-8 w-8 text-[var(--brand)]" />
            <h2 className="mt-5 text-xl font-bold text-[var(--steel)]">
              Catalogue structuré
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Produits classés par familles pour identifier rapidement les références adaptées à votre chantier.
            </p>
          </div>
          <div className="panel rounded-[2rem] p-6">
            <Truck className="h-8 w-8 text-[var(--brand)]" />
            <h2 className="mt-5 text-xl font-bold text-[var(--steel)]">
              Consultation rapide
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Recherche, filtres par catégorie et fiches détaillées pour comparer les dimensions et conditionnements.
            </p>
          </div>
          <div className="panel rounded-[2rem] p-6">
            <ShieldCheck className="h-8 w-8 text-[var(--brand)]" />
            <h2 className="mt-5 text-xl font-bold text-[var(--steel)]">
              Présentation professionnelle
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Une vitrine claire, mobile et prête pour Vercel pour valoriser votre offre produits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
