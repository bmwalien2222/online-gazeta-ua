const sampleAds = [
  {
    title: "Volkswagen Golf 7",
    category: "Авто",
    price: 12500,
    city: "Вінниця",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"
  },
  {
    title: "Сучасна квартира",
    category: "Нерухомість",
    price: 65000,
    city: "Київ",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600"
  },
  {
    title: "Apple iPhone",
    category: "Електроніка",
    price: 18000,
    city: "Львів",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600"
  },
  {
    title: "Садові меблі",
    category: "Дім",
    price: 4500,
    city: "Одеса",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
  }
];

let ads = JSON.parse(localStorage.getItem("ogua_ads") || "null") || sampleAds;

function saveAds() {
  localStorage.setItem("ogua_ads", JSON.stringify(ads));
}

function renderAds(items = ads) {
  const list = document.getElementById("adsList");
  list.innerHTML = "";

  if (!items.length) {
    list.textContent = "Оголошень не знайдено.";
    return;
  }

  items.forEach(ad => {
    const card = document.createElement("article");
    card.className = "ad-card";

    const img = document.createElement("img");
    img.src = ad.image || "";
    img.alt = ad.title;
    img.onerror = () => {
      img.src = "https://placehold.co/600x400?text=Online+Gazeta+UA";
    };

    const info = document.createElement("div");
    info.className = "ad-info";

    const title = document.createElement("h3");
    title.textContent = ad.title;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = Number(ad.price).toLocaleString("uk-UA") + " грн";

    const city = document.createElement("p");
    city.textContent = "📍 " + ad.city;

    const category = document.createElement("p");
    category.textContent = ad.category;

    info.append(title, price, city, category);
    card.append(img, info);
    list.append(card);
  });
}

function searchAds() {
  const query = document.getElementById("searchInput").value.toLowerCase();

  renderAds(ads.filter(ad =>
    (ad.title + " " + ad.city + " " + ad.category)
      .toLowerCase().includes(query)
  ));
}

function filterCategory(category) {
  renderAds(ads.filter(ad => ad.category === category));
}

function sortAds() {
  const value = document.getElementById("sortSelect").value;
  const sorted = [...ads];

  if (value === "cheap") sorted.sort((a,b) => a.price - b.price);
  if (value === "expensive") sorted.sort((a,b) => b.price - a.price);

  renderAds(sorted);
}

function showForm() {
  document.getElementById("adModal").style.display = "flex";
}

function closeForm() {
  document.getElementById("adModal").style.display = "none";
}

function showLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

document.getElementById("adForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const ad = {
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value,
    price: Number(document.getElementById("price").value),
    city: document.getElementById("city").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    image: document.getElementById("image").value.trim(),
    description: document.getElementById("description").value.trim()
  };

  if (!ad.title || !ad.city || !ad.phone || !ad.description) {
    alert("Заповніть усі обов'язкові поля.");
    return;
  }

  ads.unshift(ad);
  saveAds();
  renderAds();

  this.reset();
  closeForm();

  alert("Оголошення додано до демо-каталогу!");
});

renderAds();
