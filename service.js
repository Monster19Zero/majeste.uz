const languageToggle = document.getElementById("languageToggle");
const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("hamb");
const serviceForm = document.getElementById("serviceRequestForm");
let language = "ru";
const partVehicles = {
  "Audi": ["Q7", "A8"],
  "BMW": ["X5", "M3"],
  "Bentley": ["Bentayga"],
  "Ferrari": ["Purosangue", "296 GTB"],
  "Land Rover": ["Range Rover", "Defender"],
  "Mercedes-Benz": ["G-Class", "S-Class"],
  "Porsche": ["911", "Cayenne"]
};
const partPhotos = {
  oilFilter: {
    src: "assets/part-oil-filter.jpg",
    alt: ["Иллюстративное фото автомобильного масляного фильтра", "Illustrative photo of an automotive oil filter"],
    artist: "Nutzdatenbegleiter",
    source: "https://commons.wikimedia.org/wiki/File:Kfz-oelfilter-muenze.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  brakeDisc: {
    src: "assets/part-brake-disc.jpg",
    alt: ["Иллюстративное фото автомобильного тормозного диска", "Illustrative photo of an automotive brake disc"],
    artist: "David Monniaux",
    source: "https://commons.wikimedia.org/wiki/File:Disk_brake_dsc03682.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  brakePads: {
    src: "assets/part-brake-pads.jpg",
    alt: ["Иллюстративное фото автомобильных тормозных колодок", "Illustrative photo of automotive brake pads"],
    artist: "A7N8X",
    source: "https://commons.wikimedia.org/wiki/File:Brake_pad.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  tire: {
    src: "assets/part-tire.jpg",
    alt: ["Иллюстративное фото автомобильной шины", "Illustrative photo of a vehicle tyre"],
    artist: "Anselm Schüler",
    source: "https://commons.wikimedia.org/wiki/File:Large_tyre.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  alloyWheel: {
    src: "assets/part-alloy-wheel.jpg",
    alt: ["Иллюстративное фото литого автомобильного диска", "Illustrative photo of an alloy car wheel"],
    artist: "Ruben de Rijcke",
    source: "https://commons.wikimedia.org/wiki/File:Alloy_wheel_mercury.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  battery: {
    src: "assets/part-battery.jpg",
    alt: ["Иллюстративное фото автомобильного аккумулятора", "Illustrative photo of a car battery"],
    artist: "Shaddack",
    source: "https://commons.wikimedia.org/wiki/File:Photo-CarBattery.jpg",
    license: "Public domain",
    licenseUrl: ""
  }
};
const partCatalog = [
  { id: "bmw-x5-oil-kit", brand: "BMW", model: "X5", category: "maintenance", photo: "oilFilter", price: 165, name: ["Комплект масла и фильтров", "Oil and filter service kit"], detail: ["Демонстрационная позиция для планового ТО.", "Illustrative item for scheduled maintenance."] },
  { id: "bmw-x5-brake-discs", brand: "BMW", model: "X5", category: "brakes", photo: "brakeDisc", price: 690, name: ["Передние тормозные диски, пара", "Front brake discs, pair"], detail: ["Ориентировочная цена за пару; совместимость зависит от комплектации.", "Estimated pair price; fitment depends on vehicle trim."] },
  { id: "porsche-911-brake-pads", brand: "Porsche", model: "911", category: "brakes", photo: "brakePads", price: 480, name: ["Тормозные колодки, комплект", "Brake pad set"], detail: ["Цена указана как пример и требует проверки по VIN.", "Example price; compatibility must be checked by VIN."] },
  { id: "porsche-cayenne-tires", brand: "Porsche", model: "Cayenne", category: "tires", photo: "tire", price: 1200, name: ["Комплект шин, 4 шт.", "Tyre set, 4 pieces"], detail: ["Размер и сезонность уточняются по автомобилю.", "Size and season must be confirmed for the vehicle."] },
  { id: "audi-q7-wheel", brand: "Audi", model: "Q7", category: "wheels", photo: "alloyWheel", price: 850, name: ["Литой диск, 21″", "21-inch alloy wheel"], detail: ["Цена указана за один диск; проверьте размер и крепление.", "Price is per wheel; confirm size and fitment."] },
  { id: "mercedes-g-tires", brand: "Mercedes-Benz", model: "G-Class", category: "tires", photo: "tire", price: 1500, name: ["Комплект шин, 4 шт.", "Tyre set, 4 pieces"], detail: ["Ориентировочная стоимость комплекта без монтажа.", "Estimated set price, installation not included."] },
  { id: "bentley-bentayga-filter", brand: "Bentley", model: "Bentayga", category: "maintenance", photo: "oilFilter", price: 115, name: ["Масляный фильтр", "Oil filter"], detail: ["Подбор точного артикула выполняется по VIN.", "Exact part number is verified using the VIN."] },
  { id: "ferrari-purosangue-brakes", brand: "Ferrari", model: "Purosangue", category: "brakes", photo: "brakeDisc", price: 1450, name: ["Тормозные диски, пара", "Brake discs, pair"], detail: ["Демонстрационная оценка; наличие и артикул уточняются.", "Illustrative estimate; availability and part number must be confirmed."] },
  { id: "range-rover-battery", brand: "Land Rover", model: "Range Rover", category: "battery", photo: "battery", price: 360, name: ["Аккумулятор", "Battery"], detail: ["Тип и ёмкость подбираются по модификации автомобиля.", "Battery type and capacity depend on vehicle specification."] }
];
const partCategoryNames = {
  maintenance: ["ТО и фильтры", "Maintenance and filters"],
  brakes: ["Тормоза", "Brakes"],
  tires: ["Шины", "Tyres"],
  wheels: ["Колёса и диски", "Wheels and rims"],
  battery: ["Аккумуляторы", "Batteries"]
};
const partText = (russian, english) => language === "ru" ? russian : english;

function updatePartModels() {
  const brand = document.getElementById("partsBrand").value;
  const modelSelect = document.getElementById("partsModel");
  const previousModel = modelSelect.value;
  modelSelect.replaceChildren(new Option(
    brand === "all" ? partText("Сначала выберите марку", "Choose a make first") : partText("Все модели", "All models"),
    "all"
  ));
  modelSelect.disabled = brand === "all";
  if (brand !== "all") {
    partVehicles[brand].forEach((model) => modelSelect.add(new Option(model, model)));
    if ([...modelSelect.options].some((option) => option.value === previousModel)) modelSelect.value = previousModel;
  }
}

function renderParts() {
  const brand = document.getElementById("partsBrand").value;
  const model = document.getElementById("partsModel").value;
  const category = document.getElementById("partsCategory").value;
  const query = document.getElementById("partsSearch").value.trim().toLocaleLowerCase();
  const searchTerms = query.split(/\s+/).filter(Boolean);
  const results = partCatalog.filter((part) => {
    const text = `${part.brand} ${part.model} ${part.name[0]} ${part.name[1]} ${part.detail[0]} ${part.detail[1]}`.toLocaleLowerCase();
    return (brand === "all" || part.brand === brand)
      && (model === "all" || part.model === model)
      && (category === "all" || part.category === category)
      && searchTerms.every((term) => text.includes(term));
  });
  document.getElementById("partsCount").textContent = partText(`Найдено позиций: ${results.length}`, `Parts found: ${results.length}`);
  document.getElementById("partsEmpty").hidden = results.length > 0;
  document.getElementById("partsGrid").innerHTML = results.map((part) => {
    const categoryName = partCategoryNames[part.category][language === "ru" ? 0 : 1];
    const photo = partPhotos[part.photo];
    return `<article class="part-card">
      <div class="part-card-art" data-category="${part.category}">
        <img src="${photo.src}" alt="${photo.alt[language === "ru" ? 0 : 1]}" loading="lazy">
        <span>${categoryName}</span>
        <div class="part-photo-credit"><a href="${photo.source}" target="_blank" rel="noopener noreferrer">${photo.artist}</a><span>·</span>${photo.licenseUrl ? `<a href="${photo.licenseUrl}" target="_blank" rel="noopener noreferrer">${photo.license}</a>` : `<span>${photo.license}</span>`}</div>
      </div>
      <div class="part-card-copy">
        <div class="part-fitment">${part.brand} · ${part.model}</div>
        <h3>${part.name[language === "ru" ? 0 : 1]}</h3>
        <p>${part.detail[language === "ru" ? 0 : 1]}</p>
        <div class="part-price"><strong>${partText("от", "from")} $${part.price}</strong><span>${part.category === "wheels" ? partText("за 1 шт.", "each") : partText("ориентир", "estimate")}</span></div>
        <button class="button gold" type="button" data-part-id="${part.id}"><span>${partText("Запросить деталь", "Request this part")}</span><b>↗</b></button>
      </div>
    </article>`;
  }).join("");
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-ru], [data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll("[data-ru-html], [data-en-html]").forEach((element) => {
    element.innerHTML = element.dataset[`${language}Html`];
  });
  document.querySelectorAll("[data-ru-placeholder], [data-en-placeholder]").forEach((element) => {
    element.placeholder = element.dataset[`${language}Placeholder`];
  });
  document.querySelectorAll("[data-ru-alt], [data-en-alt]").forEach((element) => {
    element.alt = element.dataset[`${language}Alt`];
  });
  languageToggle.textContent = language.toUpperCase();
  languageToggle.setAttribute("aria-label", language === "ru" ? "Переключить на английский" : "Switch to Russian");
  document.title = language === "ru" ? "Сервисный центр — MAJESTÉ" : "Service Center — MAJESTÉ";
  updatePartModels();
  renderParts();
}

languageToggle.addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  applyLanguage();
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

serviceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(serviceForm);
  const subject = language === "ru" ? "Запрос в сервис MAJESTÉ" : "MAJESTÉ service request";
  const body = [
    `${language === "ru" ? "Имя" : "Name"}: ${fields.get("name")}`,
    `${language === "ru" ? "Контакт" : "Contact"}: ${fields.get("contact")}`,
    `${language === "ru" ? "Автомобиль" : "Vehicle"}: ${fields.get("vehicle") || "-"}`,
    `${language === "ru" ? "Услуга" : "Service"}: ${fields.get("service")}`,
    `${language === "ru" ? "Описание" : "Details"}: ${fields.get("details") || "-"}`
  ].join("\n");
  window.location.href = `mailto:majeste@mail.uz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

Object.keys(partVehicles).forEach((brand) => {
  document.getElementById("partsBrand").add(new Option(brand, brand));
});
document.getElementById("partsBrand").addEventListener("change", () => {
  updatePartModels();
  renderParts();
});
document.getElementById("partsModel").addEventListener("change", renderParts);
document.getElementById("partsCategory").addEventListener("change", renderParts);
document.getElementById("partsSearch").addEventListener("input", renderParts);
document.getElementById("partsGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-part-id]");
  if (!button) return;
  const part = partCatalog.find((item) => item.id === button.dataset.partId);
  if (!part) return;
  document.querySelector('#serviceRequestForm [name="vehicle"]').value = `${part.brand} ${part.model}`;
  document.querySelector('#serviceRequestForm [name="service"]').value = "parts";
  document.querySelector('#serviceRequestForm [name="details"]').value = `${part.name[language === "ru" ? 0 : 1]} — ${partText("ориентир", "estimate")} $${part.price}`;
  document.getElementById("serviceRequest").scrollIntoView({ behavior: "smooth", block: "start" });
});
applyLanguage();
