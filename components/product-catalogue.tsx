"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";
import { categories, Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

const allFilter = "Toutes";

export function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(allFilter);
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === allFilter || product.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          product.name,
          product.description,
          product.size,
          product.unit,
          product.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const visibleProduct =
    filteredProducts.find((product) => product.id === selectedProduct.id) ??
    filteredProducts[0] ??
    null;

  return (
    <section className="container-shell pb-10 md:pb-16">
      <div id="gammes" className="panel rounded-[2rem] p-6 md:p-8">
        <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative max-w-xl flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Rechercher un produit, une taille ou une catégorie"
                  className="w-full rounded-full border border-[var(--line)] bg-white px-12 py-4 text-sm outline-none focus:border-[var(--brand)]"
                />
              </div>
              <div className="rounded-full bg-[var(--brand-soft)] px-4 py-3 text-sm font-semibold text-[var(--brand-deep)]">
                {filteredProducts.length} référence(s)
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {[allFilter, ...categories].map((item) => {
                const active = category === item;

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-[var(--steel)] text-white"
                        : "border border-[var(--line)] bg-white text-[var(--steel)] hover:bg-[#fbf7ee]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                    isActive={visibleProduct?.id === product.id}
                  />
                ))
              ) : (
                <div className="col-span-full rounded-[1.5rem] border border-dashed border-[var(--line)] bg-white/70 p-8 text-center">
                  <p className="text-lg font-semibold text-[var(--steel)]">
                    Aucun produit ne correspond à votre recherche
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    Essayez une autre catégorie ou un mot-clé plus large pour afficher davantage de références.
                  </p>
                </div>
              )}
            </div>
          </div>

          <aside className="xl:sticky xl:top-24 xl:self-start">
            {visibleProduct ? (
              <div className="rounded-[1.75rem] border border-[var(--line)] bg-white/90 p-5 shadow-[0_24px_48px_rgba(51,65,85,0.08)]">
                <div className="relative h-64 overflow-hidden rounded-[1.5rem] bg-[#f1eadb]">
                  <Image
                    src={visibleProduct.image}
                    alt={visibleProduct.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 35vw"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-deep)]">
                    {visibleProduct.category}
                  </p>
                  <h3 className="mt-2 text-3xl font-black text-[var(--steel)]">
                    {visibleProduct.name}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {visibleProduct.description}
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <InfoRow label="Taille / type" value={visibleProduct.size} />
                  <InfoRow label="Conditionnement" value={visibleProduct.unit} />
                  <InfoRow
                    label="Prix indicatif"
                    value={formatPrice(visibleProduct.price)}
                  />
                </div>

                <div className="mt-6 rounded-[1.5rem] bg-[#f8f4ea] p-5">
                  <p className="text-sm font-semibold text-[var(--steel)]">
                    Besoin d&apos;un devis ou d&apos;une référence équivalente ?
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    Contactez notre équipe commerciale pour vérifier la disponibilité, les volumes et les conditions professionnelles.
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="https://wa.me/212601020304?text=Bonjour%2C%20je%20souhaite%20un%20devis%20pour%20la%20r%C3%A9f%C3%A9rence%20produit."
                      className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-deep)]"
                    >
                      Demander un devis
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center rounded-full border border-[var(--line)] px-5 py-3 text-sm font-semibold text-[var(--steel)] transition hover:bg-white"
                    >
                      Voir les contacts
                    </a>
                  </div>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-[1.25rem] border border-[var(--line)] bg-[#fffdf8] px-4 py-3 text-sm">
      <span className="text-[var(--muted)]">{label}</span>
      <span className="text-right font-semibold text-[var(--steel)]">{value}</span>
    </div>
  );
}
