const btnProduk = document.getElementById("btnProduk");
const produkList = document.getElementById("produk-list");
const status = document.getElementById("status");

btnProduk.addEventListener("click", () => {
  status.textContent = "Memuat produk...";
  fetch("https://jsonplaceholder.typicode.com/posts") // Ganti dengan API produk yang sebenarnya
    .then((response) => response.json())
    .then((data) => {
      produkList.innerHTML = "";
      data.slice(0, 10).forEach((produk) => {
        const card = document.createElement("div");
        card.className = "produk-card";

        const title = document.createElement("h2");
        title.textContent = produk.title;

        const body = document.createElement("p");
        body.textContent = produk.body;

        card.appendChild(title);
        card.appendChild(body);
        produkList.appendChild(card);
      });

      status.textContent = "Produk berhasil dimuat.";
    })
    .catch((error) => {
      console.error("Error:", error);
      status.textContent = "Gagal memuat produk.";
    });
});