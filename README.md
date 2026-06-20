# Quincaillerie Pro

Catalogue professionnel en français pour un fournisseur de visserie, tournevis, chevilles, forets et accessoires.

## Stack technique

- Next.js avec TypeScript
- Tailwind CSS
- Prêt pour Vercel

## Lancer le projet en local

```bash
pnpm install
pnpm dev
```

Le site sera disponible sur `http://localhost:3000`.

## Ajouter des produits

Tous les produits sont centralisés dans [data/products.ts](/Users/ael/Documents/Codex/2026-06-18/build-a-professional-order-website-for/data/products.ts).

Chaque produit doit contenir :

- `id`
- `name`
- `category`
- `description`
- `size`
- `unit`
- `price` facultatif
- `image`

Exemple :

```ts
{
  id: "vis-bois-011",
  name: "Vis à bois tête fraisée",
  category: "Vis",
  description: "Vis polyvalente pour bois massif.",
  size: "5 x 50 mm",
  unit: "Boîte de 100 pièces",
  price: 9.5,
  image: "/products/vis-bois-011.jpg",
}
```

## Ajouter des photos produit

1. Déposez les fichiers image dans `/public/products/`.
2. Utilisez des noms simples comme `vis-bois-011.jpg`.
3. Référencez ensuite l'image dans `data/products.ts` via `image: "/products/vis-bois-011.jpg"`.

## Personnaliser les contacts

Les coordonnées visibles sur le site sont actuellement définies dans [components/contact-section.tsx](/Users/ael/Documents/Codex/2026-06-18/build-a-professional-order-website-for/components/contact-section.tsx).

Vous pouvez y modifier :

- le numéro de téléphone
- le lien WhatsApp
- l'adresse email
- l'adresse du magasin

## Déploiement GitHub vers Vercel

1. Créez un dépôt GitHub et poussez ce projet.
2. Connectez le dépôt à Vercel.
3. Déployez sans configuration d'environnement spécifique.
4. Vérifiez le rendu du catalogue sur mobile et desktop.

## Structure utile

- `app/` : pages principales
- `components/` : sections d'interface
- `data/products.ts` : catalogue administrable
- `public/products/` : images produit locales

## Remarques

- Le site ne contient ni panier, ni commande, ni paiement.
- Si un prix n'est pas renseigné, l'affichage devient `Prix sur demande`.
- Le catalogue inclut une recherche, des filtres et une fiche détail produit.
