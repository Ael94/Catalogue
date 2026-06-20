export function CatalogueSection() {
  return (
    <section id="catalogue" className="container-shell py-10 md:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand-deep)]">
            Catalogue
          </p>
          <h2 className="mt-2 text-3xl font-black text-[var(--steel)] md:text-5xl">
            Produits essentiels pour la fixation et l&apos;outillage.
          </h2>
        </div>
        <p className="max-w-2xl text-base leading-7 text-[var(--muted)]">
          Naviguez par famille, recherchez une référence et consultez les informations techniques essentielles depuis une interface simple et rapide.
        </p>
      </div>
    </section>
  );
}
