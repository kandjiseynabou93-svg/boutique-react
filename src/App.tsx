import { useState } from "react";
import { catalogue } from "./catalogue";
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
            <li key={produit.id}>
              {produit.nom} — {produit.prix} F CFA{" "}
              <button
                type="button"
                disabled={produit.stock === 0}
                onClick={() => setPanier(ajouterAuPanier(panier, produit))}
              >
                {produit.stock === 0 ? "Épuisé" : "Ajouter au panier"}
              </button>
            </li>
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
              <li key={ligne.produit.id}>
                <button
                  type="button"
                  onClick={() => diminuerQuantite(ligne.produit.id)}
                >
                  -
                </button>{" "}
                {ligne.quantite}{" "}
                <button
                  type="button"
                  onClick={() =>
                    setPanier(ajouterAuPanier(panier, ligne.produit))
                  }
                >
                  +
                </button>{" "}
                {ligne.produit.nom} : {ligne.produit.prix * ligne.quantite} F CFA{" "}
                <button
                  type="button"
                  onClick={() =>
                    setPanier(retirerDuPanier(panier, ligne.produit.id))
                  }
                >
                  Retirer
                </button>
              </li>
            ))}
          </ul>
          <p>Total : {totalPanier(panier)} F CFA</p>
        </>
      )}
    </main>
  );
}

export default App;
