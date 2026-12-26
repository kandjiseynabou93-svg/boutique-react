import type { Produit } from "./types";

interface CarteProduitProps {
  produit: Produit;
  onAjouter: (produit: Produit) => void;
}

export function CarteProduit({ produit, onAjouter }: CarteProduitProps) {
  return (
    <li>
      {produit.nom} — {produit.prix} F CFA{" "}
      <button
        type="button"
        disabled={produit.stock === 0}
        onClick={() => onAjouter(produit)}
      >
        {produit.stock === 0 ? "Épuisé" : "Ajouter au panier"}
      </button>
    </li>
  );
}
