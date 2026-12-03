(() => {
    "use strict";

    // City order and photo dimensions. Files follow pic/<id>_<number>.JPG.
    // Photos are 768 × 1152 by default; sizes lists exceptions by photo number.
    // Dimensions reserve space before each lazy-loaded image arrives.
    const cities = [
        { id: "lisbon", name: "Lisbon", coverAlt: "Lisbon",
          count: 21 },
        { id: "porto", name: "Porto", coverAlt: "Porto",
          count: 21, sizes: {20: [768, 1024]} },
        { id: "toledo", name: "Toledo", coverAlt: "Toledo",
          count: 18, sizes: {17: [768, 1024]} },
        { id: "santiago", name: "Santiago de Compostela", coverAlt: "Santiago",
          count: 12 },
        { id: "barcelona", name: "Barcelona", coverAlt: "Barcelona",
          count: 11, sizes: {11: [768, 1024]} },
        { id: "sydney", name: "Sydney", coverAlt: "Sydney",
          count: 23, sizes: {18: [768, 1024]} },
    ];

    const strip = document.getElementById("location-strip");
    const drawers = document.getElementById("photo-drawers");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panels = new Map();
    const covers = new Map();

    function createElement(tag, className, text) {
        const node = document.createElement(tag);
        node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function makePhoto(src, alt, size) {
        const image = document.createElement("img");
        image.src = src;
        image.alt = alt;
        image.loading = "lazy";
        image.decoding = "async";
        if (size) [image.width, image.height] = size;
        return image;
    }

    function makeArrow(direction, label, controls) {
        const button = createElement("button", `nav-btn ${direction < 0 ? "left" : "right"}`, direction < 0 ? "❮" : "❯");
        button.type = "button";
        button.dataset.scroll = direction;
        button.setAttribute("aria-label", label);
        button.setAttribute("aria-controls", controls);
        return button;
    }

    function createCover(city) {
        const button = createElement("button", "location-cover");
        button.type = "button";
        button.dataset.city = city.id;
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-controls", city.id);
        button.append(
            makePhoto(`pic/${city.id}_cover.JPG`, city.coverAlt),
            createElement("span", "location-name", city.name)
        );
        return button;
    }

    function createPanel(city) {
        const panel = createElement("div", "drawer-wrapper wide-media");
        panel.id = city.id;
        panel.hidden = true;
        const scroll = createElement("div", "drawer-scroll");
        scroll.id = `${city.id}-photos`;
        scroll.tabIndex = 0;
        scroll.setAttribute("role", "region");
        scroll.setAttribute("aria-label", `${city.name} photos`);
        panel.append(
            makeArrow(-1, `Previous ${city.name} photos`, scroll.id),
            scroll,
            makeArrow(1, `Next ${city.name} photos`, scroll.id)
        );
        return panel;
    }

    function populatePanel(city, panel) {
        const scroll = panel.querySelector(".drawer-scroll");
        if (scroll.childElementCount) return;
        for (let number = 1; number <= city.count; number++) {
            const size = city.sizes?.[number] ?? [768, 1152];
            const item = createElement("div", "drawer-item");
            item.append(makePhoto(`pic/${city.id}_${number}.JPG`, `${city.name} — photo ${number}`, size));
            scroll.append(item);
        }
    }

    function selectCity(city) {
        for (const [id, cover] of covers) {
            const selected = id === city.id;
            cover.classList.toggle("active", selected);
            cover.setAttribute("aria-pressed", String(selected));
            panels.get(id).hidden = !selected;
        }
        populatePanel(city, panels.get(city.id));
    }

    function scrollGallery(button) {
        const area = document.getElementById(button.getAttribute("aria-controls"));
        if (!area) return;
        const first = area.querySelector(".drawer-item");
        const gap = parseFloat(getComputedStyle(area).columnGap) || 0;
        const distance = first ? (first.offsetWidth + gap) * 2 : 200;
        area.scrollBy({
            left: Number(button.dataset.scroll) * distance,
            behavior: reducedMotion.matches ? "instant" : "smooth"
        });
    }

    for (const city of cities) {
        const cover = createCover(city);
        const panel = createPanel(city);
        covers.set(city.id, cover);
        panels.set(city.id, panel);
        strip.append(cover);
        drawers.append(panel);
    }

    // One delegated listener handles both gallery controls and city selection.
    document.querySelector(".travel-gallery").addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        if (button.dataset.city) {
            const city = cities.find((entry) => entry.id === button.dataset.city);
            if (city) selectCity(city);
        } else if (button.dataset.scroll) {
            scrollGallery(button);
        }
    });

    if (cities.length) selectCity(cities[0]);
})();
