export function ServicesSection() {
  const items = [
    {
      title: "Références claires et structurées",
      description:
        "Une sélection de vis, tournevis, chevilles, forets et accessoires présentée avec les informations techniques utiles.",
    },
    {
      title: "Accès rapide aux gammes",
      description:
        "Filtres, recherche et consultation détaillée pour gagner du temps sur l'identification produit.",
    },
    {
      title: "Vitrine digitale fiable",
      description:
        "Un site propre, rapide et entièrement en français pour renforcer votre image de fournisseur professionnel.",
    },
  ];

  return (
    <section id="services" className="container-shell py-10 md:py-16">
      <div className="panel rounded-[2rem] p-8 md:p-12">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand-deep)]">
            Services
          </p>
          <h2 className="mt-2 text-3xl font-black text-[var(--steel)] md:text-5xl">
            Une présentation conçue pour inspirer confiance aux professionnels.
          </h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.5rem] border border-[var(--line)] bg-white/80 p-6"
            >
              <h3 className="text-xl font-bold text-[var(--steel)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
