import type { LignePanier, Produit } from "./types";

interface LigneDuPanierProps {
  ligne: LignePanier;
  onDiminuer: (idProduit: number) => void;
  onAugmenter: (produit: Produit) => void;
  onRetirer: (idProduit: number) => void;
}

export function LigneDuPanier({
  ligne,
  onDiminuer,
  onAugmenter,
  onRetirer,
}: LigneDuPanierProps) {
  return (
    <li>
      <button type="button" onClick={() => onDiminuer(ligne.produit.id)}>
        -
      </button>{" "}
      {ligne.quantite}{" "}
      <button type="button" onClick={() => onAugmenter(ligne.produit)}>
        +
      </button>{" "}
      {ligne.produit.nom} : {ligne.produit.prix * ligne.quantite} F CFA{" "}
      <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
        Retirer
      </button>
    </li>
  );
}
