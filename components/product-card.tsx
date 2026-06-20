import Image from "next/image";

import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function ProductCard({
  product,
  onSelect,
  isActive = false,
}: {
  product: Product;
  onSelect?: (product: Product) => void;
  isActive?: boolean;
}) {
  return (
    <article
      className={`panel rounded-[1.75rem] p-4 transition ${
        isActive ? "ring-2 ring-[var(--brand)]" : ""
      }`}
    >
      <div className="relative h-52 overflow-hidden rounded-[1.25rem] bg-[#f1eadb]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-deep)]">
          {product.category}
        </p>
        <h3 className="mt-2 text-xl font-bold text-[var(--steel)]">
          {product.name}
        </h3>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          {product.description}
        </p>
      </div>

      <dl className="mt-5 grid gap-2 text-sm">
        <div className="flex justify-between gap-4 rounded-2xl bg-white/80 px-4 py-3">
          <dt className="text-[var(--muted)]">Taille / type</dt>
          <dd className="font-semibold text-[var(--steel)]">{product.size}</dd>
        </div>
        <div className="flex justify-between gap-4 rounded-2xl bg-white/80 px-4 py-3">
          <dt className="text-[var(--muted)]">Conditionnement</dt>
          <dd className="font-semibold text-[var(--steel)]">{product.unit}</dd>
        </div>
        <div className="flex justify-between gap-4 rounded-2xl bg-white/80 px-4 py-3">
          <dt className="text-[var(--muted)]">Prix</dt>
          <dd className="font-semibold text-[var(--steel)]">
            {formatPrice(product.price)}
          </dd>
        </div>
      </dl>

      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-5 w-full rounded-full bg-[var(--steel)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Voir les détails
        </button>
      ) : null}
    </article>
  );
}
