const gallery = document.getElementById("gallery");
const statusEl = document.getElementById("status");
const loadMoreBtn = document.getElementById("load-more");

let page = 1;      // on pagine
const limit = 12;  // nb d'images par chargement

async function loadPhotos(reset = false) {
  try {
    statusEl.textContent = "Chargement en cours…";
    loadMoreBtn.disabled = true;

    const url = `https://picsum.photos/v2/list?page=${page}&limit=${limit}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error("Réponse réseau non OK");
    const photos = await r.json(); // ← tableau d'objets

    if (reset) gallery.innerHTML = "";

    // Pour chaque photo → créer figure > img + figcaption
    const frag = document.createDocumentFragment();
    for (const p of photos) {
      const figure = document.createElement("figure");

      // image taillée : évite de charger des images énormes
      const img = document.createElement("img");
      img.src = `https://picsum.photos/id/${p.id}/400/300`;
      img.alt = `Photo aléatoire par ${p.author}`;

      const cap = document.createElement("figcaption");
      cap.textContent = `Auteur : ${p.author}`;

      figure.appendChild(img);
      figure.appendChild(cap);
      frag.appendChild(figure);
    }
    gallery.appendChild(frag);

    statusEl.textContent = `Chargé : ${photos.length} images (page ${page}).`;
  } catch (e) {
    console.error(e);
    statusEl.textContent = "Erreur de chargement. Réessaie.";
  } finally {
    loadMoreBtn.disabled = false;
  }
}

// Charger la première page au démarrage
document.addEventListener("DOMContentLoaded", () => {
  loadPhotos(/* reset = */ true);
});

// Charger d'autres images
loadMoreBtn.addEventListener("click", () => {
  page += 1;
  loadPhotos();
});