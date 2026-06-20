export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-[#f9f4ea]/90 backdrop-blur">
      <div className="container-shell flex items-center justify-between gap-4 py-4">
        <a href="#accueil" className="flex items-center gap-3">
          <div className="rounded-2xl bg-[var(--steel)] px-3 py-2 text-sm font-bold tracking-[0.2em] text-white">
            QP
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--brand-deep)]">
              Quincaillerie Pro
            </p>
            <p className="text-sm text-[var(--muted)]">
              Visserie, outillage et fournitures de chantier
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--steel)] md:flex">
          <a href="#accueil">Accueil</a>
          <a href="#catalogue">Catalogue</a>
          <a href="#gammes">Gammes</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--brand-deep)]"
        >
          Demander un devis
        </a>
      </div>
    </header>
  );
}
