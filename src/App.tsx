import { useState } from "react";
import { CarteProduit } from "./CarteProduit";
import { catalogue } from "./catalogue";
import { LigneDuPanier } from "./LigneDuPanier";
import {
  ajouterAuPanier,
  nombreArticles,
  retirerDuPanier,
  totalPanier,
} from "./panier";
import type { LignePanier } from "./types";

export function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  const categories = Array.from(
    new Set(catalogue.map((produit) => produit.categorie))
  );

  const produitsFiltres = catalogue.filter((produit) => {
    const correspondNom = produit.nom
      .toLowerCase()
      .includes(recherche.trim().toLowerCase());
    const correspondCategorie =
      categorie === "toutes" || produit.categorie === categorie;
    return correspondNom && correspondCategorie;
  });

  function diminuerQuantite(idProduit: number): void {
    setPanier(
      panier
        .map((ligne) =>
          ligne.produit.id === idProduit
            ? { ...ligne, quantite: ligne.quantite - 1 }
            : ligne
        )
        .filter((ligne) => ligne.quantite > 0)
    );
  }

  return (
    <main>
      <h1>Mini-boutique</h1>
      <input
        type="search"
        placeholder="Rechercher un produit..."
        value={recherche}
        onChange={(event) => setRecherche(event.target.value)}
      />{" "}
      <select
        value={categorie}
        onChange={(event) => setCategorie(event.target.value)}
      >
        <option value="toutes">Toutes les catégories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <p>Articles dans le panier : {nombreArticles(panier)}</p>

      {produitsFiltres.length === 0 ? (
        <p>Aucun produit ne correspond à votre recherche.</p>
      ) : (
        <ul>
          {produitsFiltres.map((produit) => (
            <CarteProduit
              key={produit.id}
              produit={produit}
              onAjouter={(p) => setPanier(ajouterAuPanier(panier, p))}
            />
          ))}
        </ul>
      )}

      <h2>Panier</h2>
      {panier.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          <ul>
            {panier.map((ligne) => (
              <LigneDuPanier
                key={ligne.produit.id}
                ligne={ligne}
                onDiminuer={diminuerQuantite}
                onAugmenter={(p) => setPanier(ajouterAuPanier(panier, p))}
                onRetirer={(id) => setPanier(retirerDuPanier(panier, id))}
              />
            ))}
          </ul>
          <p>Total : {totalPanier(panier)} F CFA</p>
        </>
      )}
    </main>
  );
}

export default App;
