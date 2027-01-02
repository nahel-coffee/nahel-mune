const products = [
    ["Ice Matcha", "ماتشا مثلجة", 20, 34, "#5b7042"],
    ["Blue Matcha", "ماتشا زرقاء", 20, 36, "#544583"],
    ["Ice Hibiscus", "كركديه مثلج", 16, 38, "#8a354d"],
    ["Spanish Latte", "سبانش لاتيه", 18, 32, "#9b623c"],
    ["Dirty Espresso", "ديرتي إسبريسو", 18, 8, "#794344"],
    ["V60 Ice", "في سيكستي بارد", 18, 12, "#6b5140"],
    ["V60 Hot", "في سيكستي ساخن", 18, 6, "#565b3e"],
    ["Coffee Day Hot", "قهوة اليوم ساخنة", 9, 14, "#444a36"],
    ["Coffee Day Ice", "قهوة اليوم باردة", 9, 10, "#6f4b35"],
    ["Flat White", "فلات وايت", 15, 88, "#956748"],
    ["Espresso", "إسبريسو", 12, 22, "#6e7440"],
    ["Latte", "لاتيه", 16, 88, "#98704e"],
    ["Cappuccino", "كابتشينو", 15, 88, "#825839"],
    ["Cortado", "كورتادو", 15, 20, "#95643e"],
    ["Espresso Alfredo", "إسبريسو ألفريدو", 16, 28, "#a56a32"],
    ["Iced Tea", "شاي مثلج", 16, 30, "#a16f34"],
    ["Coffee Box", "بوكس القهوة", 40, 46, "#827a60"],
    ["Hibiscus Box", "بوكس الكركديه", 55, 44, "#626b3d"],
    ["Turkey Sandwich", "ساندويتش تركي", 12, 52, "#9d6836"],
    ["Cheese Sandwich", "ساندويتش جبن", 12, 54, "#887046"],
    ["Halloumi Sandwich", "ساندويتش حلوم", 12, 56, "#97623a"],
    ["Butterfly Croissant", "كرواسون باترفلاي", 12, 60, "#a36b32"],
    ["Almond Croissant", "كرواسون اللوز", 9, 58, "#a57840"],
    ["Cookies", "كوكيز", 9, 72, "#a67a43"],
    ["Cheese Madrid", "تشيز مدريد", 16, 70, "#9b7149"],
    ["Cheese Cake Bites", "قطع تشيز كيك", 20, 66, "#965c6d"],
    ["Chocolate Pecan Nahl", "شوكولاتة بيكان نهل", 26, 68, "#725143"]
];

let current = 0;

const button = document.querySelector("button");
const image = document.getElementById("productImage");
const title = document.querySelector("main h2");
const description = document.querySelectorAll("main p")[0];
const priceText = document.querySelectorAll("main p")[1];

const elements = [image, title, description, priceText];
button.addEventListener("click", () => {
    goToProduct((current + 1) % products.length);
});
const particleField = document.createElement("div");

particleField.className = "particle-field";
particleField.setAttribute("aria-hidden", "true");

document.querySelector("main").appendChild(particleField);

function updateEffects() {

    const imgNumber = products[current][3];

    let effect = "gold";

    if (imgNumber === 34) {
        effect = "leaf";
    }

    else if ([36, 38, 32, 12, 10, 30, 28, 8].includes(imgNumber)) {
        effect = "ice";
    }

    else if ([6, 14, 88, 22, 20].includes(imgNumber)) {
        effect = "steam";
    }

    particleField.className = "particle-field " + effect;
    particleField.innerHTML = "";

    for (let i = 0; i < 14; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.setProperty("--x", Math.random() * 95 + "%");
        
        particle.style.setProperty("--y", Math.random() * 95 + "%");
        particle.style.setProperty("--delay", -Math.random() * 5 + "s");

        particleField.appendChild(particle);
    }
}

updateEffects();

const observer = new MutationObserver(updateEffects);

observer.observe(image, {
    attributes: true,
    attributeFilter: ["src"]
});
const categories = [
    { name: "المشروبات", start: 0, end: 16 },
    { name: "البوكسات", start: 16, end: 18 },
    { name: "المخبوزات", start: 18, end: 23 },
    { name: "الحلويات", start: 23, end: 27 }
];

const navigation = document.createElement("nav");
navigation.className = "menu-categories";

document.querySelector("header").after(navigation);

const productList = document.createElement("div");
productList.className = "product-list";

document.querySelector("main").after(productList);
async function goToProduct(index) {
    if (button.disabled) return;

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const distance =
        (index - current + products.length) % products.length;

    const direction = distance > products.length / 2 ? -1 : 1;

    const group = [image, title, description, priceText, nutrition];

    button.disabled = true;

    const rect = image.getBoundingClientRect();

  if (rect.top < 64 || rect.bottom > window.innerHeight - 64) {
        document.querySelector("main").scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "start"
        });
    }

    let outgoing = [];

    try {
        outgoing = group.map((element, i) =>
            element.animate(
                i === 0 ? [
                    { opacity: 1, translate: "0 0", scale: 1, rotate: "0deg" },
                    { opacity: 0.7, translate: `${-55 * direction}px -20px`, scale: 0.94, rotate: `${-6 * direction}deg` },
                    { opacity: 0, translate: `${-130 * direction}px -45px`, scale: 0.78, rotate: `${-14 * direction}deg` }
                ] : [
                    { opacity: 1, translate: "0 0" },
                    { opacity: 0, translate: "0 -20px" }
                ], {
                    duration: reduced ? 0 : 300,
                    easing: "ease-in",
                    fill: "forwards"
                }
            )
        );

        await Promise.all(outgoing.map(a => a.finished));

        current = index;

        const [name, arabic, price, img, color] = products[current];

        title.textContent = name;
        description.textContent = arabic;
        priceText.textContent = price + " SAR";

        image.src = `assets/p${img}.webp`;
        image.alt = name;

        document.body.style.setProperty("--scene-color", color);

        outgoing.forEach(a => a.cancel());

        const incoming = group.map((element, i) =>
            element.animate(
                i === 0 ? [
                  { opacity: 0, translate: `${150 * direction}px 35px`, scale: 0.70, rotate: `${20 * direction}deg` },
{ opacity: 1, translate: `${12 * direction}px -8px`, scale: 1.04, rotate: "0deg", offset: 0.75 },
{ opacity: 1, translate: "0 0", scale: 1, rotate: "0deg" }
                ] : [
                    { opacity: 0, translate: "0 25px" },
                    { opacity: 1, translate: "0 0" }
                ], {
                    duration: reduced ? 0 : 600,
                    delay: reduced ? 0 : i * 40,
                    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                    fill: "backwards"
                }
            )
        );

        await Promise.all(incoming.map(a => a.finished));

    } finally {
        outgoing.forEach(a => a.cancel());
        button.disabled = false;
    }
}
function renderMenu() {

    navigation.innerHTML = "";
    productList.innerHTML = "";

    categories.forEach(category => {

        const tab = document.createElement("button");

        tab.textContent = category.name;

        const active =
            current >= category.start &&
            current < category.end;

        if (active) {

            tab.classList.add("active");

            for (
                let i = category.start;
                i < category.end;
                i++
            ) {

                const item = document.createElement("button");

                item.className = "product-card";

                if (i === current) {
                    item.classList.add("selected");
                }

                item.innerHTML = `
                    <img src="assets/p${products[i][3]}.webp" alt="${products[i][0]}">
                    <span>${products[i][0]}</span>
                `;

                item.onclick = () => goToProduct(i);

                productList.appendChild(item);
            }
        }

        tab.onclick = () => goToProduct(category.start);

        navigation.appendChild(tab);
    });
}

renderMenu();

new MutationObserver(renderMenu).observe(image, {
    attributes: true,
    attributeFilter: ["src"]
});
const controls = document.createElement("div");
controls.className = "menu-controls";

const previous = document.createElement("button");
previous.textContent = "السابق";

const counter = document.createElement("span");
counter.className = "product-counter";

button.before(controls);
controls.append(previous, counter, button);

previous.onclick = function () {
    goToProduct(
        (current - 1 + products.length) % products.length
    );
};

function updateCounter() {

    counter.textContent =
        String(current + 1).padStart(2, "0") +
        " / " + products.length;
}

updateCounter();

new MutationObserver(updateCounter).observe(image, {
    attributes: true,
    attributeFilter: ["src"]
});
const calories = [
    220, 110, 5, 225, 220, 2,
    2, 0, 0, 110, 2, 110,
    110, 40, 0, 90, 40, 40,
    489, 512, 555, 289, 312,
    400, 450, 600, 400
];

const nutrition = document.createElement("div");

nutrition.className = "nutrition";

controls.before(nutrition);

function updateNutrition() {

    let allergens = "";

    if (current < 16) {
        allergens = "مسببات الحساسية المذكورة للقسم: الحليب";
    }

    else if (current >= 18) {
        allergens = "مسببات الحساسية المذكورة للقسم: الحليب، الجلوتين، الفول السوداني، البيض";
    }

    nutrition.innerHTML = `
        <span>${calories[current]} CAL</span>
        <small>${allergens}</small>
    `;
}

updateNutrition();

new MutationObserver(updateNutrition).observe(image, {
    attributes: true,
    attributeFilter: ["src"]
});
(() => {
    const productImage = document.getElementById("productImage");
    const stage = document.querySelector("main");

    if (!productImage || !stage) return;

    let gesture = null;
    let wheelTotal = 0;
    let lastWheel = 0;
    let wheelLock = 0;

    stage.style.touchAction = "pan-y pinch-zoom";
    productImage.style.touchAction = "pan-y pinch-zoom";
    productImage.style.pointerEvents = "auto";
    productImage.style.cursor = "grab";
    productImage.style.userSelect = "none";
    productImage.draggable = false;

    particleField.style.pointerEvents = "none";

    function moveProduct(direction) {
        goToProduct(
            (current + direction + products.length) % products.length
        );
    }

    let mobileStart = null;

stage.addEventListener("touchstart", (e) => {
    mobileStart = null;

    if (e.touches.length !== 1 || button.disabled) return;
    if (e.target.closest("button, a, input")) return;

    mobileStart = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        onImage: e.target === productImage
    };
}, { passive: true });

stage.addEventListener("touchmove", (e) => {
    if (!mobileStart || e.touches.length !== 1) {
        mobileStart = null;
        return;
    }

    const dx = e.touches[0].clientX - mobileStart.x;
    const dy = e.touches[0].clientY - mobileStart.y;

    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
    }
}, { passive: false });

stage.addEventListener("touchend", (e) => {
    if (!mobileStart) return;

    const start = mobileStart;
    mobileStart = null;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;

    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        moveProduct(dx < 0 ? 1 : -1);
    } else if (start.onImage && Math.abs(dx) < 10 && Math.abs(dy) < 10) {
        if (e.cancelable) e.preventDefault();
        moveProduct(1);
    }
}, { passive: false });

stage.addEventListener("touchcancel", () => {
    mobileStart = null;
});

stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || !e.isPrimary || e.button !== 0 || button.disabled) return;
        if (e.target.closest("button, a, input")) return;

        gesture = {
            x: e.clientX,
            y: e.clientY,
            id: e.pointerId,
            onImage: e.target === productImage,
            dragged: false
        };

        productImage.style.cursor = "grabbing";
    });

    window.addEventListener("pointermove", (e) => {
        if (!gesture || gesture.id !== e.pointerId) return;

        const dx = e.clientX - gesture.x;
        const dy = e.clientY - gesture.y;

        if (Math.abs(dx) > 12 || Math.abs(dy) > 12) {
            gesture.dragged = true;
        }

        if (Math.abs(dx) > Math.abs(dy)) {
            productImage.style.translate =
                Math.max(-100, Math.min(100, dx)) + "px 0";
        }
    });

    window.addEventListener("pointerup", (e) => {
        if (!gesture || gesture.id !== e.pointerId) return;

        const dx = e.clientX - gesture.x;
        const dy = e.clientY - gesture.y;
        const tap = gesture.onImage && !gesture.dragged;

        gesture = null;
        productImage.style.translate = "";
        productImage.style.cursor = "grab";

        if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
            moveProduct(dx < 0 ? 1 : -1);
        } else if (tap) {
            moveProduct(1);
        }
    });

    window.addEventListener("pointercancel", () => {
        gesture = null;
        productImage.style.translate = "";
        productImage.style.cursor = "grab";
    });

    stage.addEventListener("wheel", (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;

        e.preventDefault();

        const now = Date.now();

        if (now - lastWheel > 200) wheelTotal = 0;

        lastWheel = now;

        if (now < wheelLock) return;

        wheelTotal += e.deltaX;

        if (Math.abs(wheelTotal) > 30) {
            moveProduct(wheelTotal > 0 ? 1 : -1);
            wheelTotal = 0;
            wheelLock = now + 1200;
        }
    }, { passive: false });

    productImage.tabIndex = 0;
    productImage.setAttribute("role", "button");
    productImage.setAttribute("aria-label", "المنتج التالي");

    productImage.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            moveProduct(1);
        }
    });
})();
const moodBox = document.createElement("section");
moodBox.className = "nahel-mood";

moodBox.innerHTML = `
    <button type="button" class="mood-toggle"
        aria-expanded="false" aria-controls="mood-panel">
        ✦ وش مزاجك اليوم؟
    </button>

    <div class="mood-options" id="mood-panel" hidden>
        <button data-mood="fresh">أبي شيء منعش</button>
        <button data-mood="strong">أبي قهوة قوية</button>
        <button data-mood="warm">أبي شيء دافئ</button>
        <button data-mood="sweet">أبي أحلّي</button>
    </div>
`;

navigation.after(moodBox);

const moodToggle = moodBox.querySelector(".mood-toggle");
const moodPanel = moodBox.querySelector(".mood-options");

const moodProducts = {
    fresh: [0, 1, 2, 15],
    strong: [6, 7, 10, 13],
    warm: [6, 7, 9, 11, 12],
    sweet: [23, 24, 25, 26]
};

moodToggle.addEventListener("click", () => {
    moodPanel.hidden = !moodPanel.hidden;

    moodToggle.setAttribute(
        "aria-expanded",
        String(!moodPanel.hidden)
    );
});

moodPanel.querySelectorAll("button").forEach(choice => {
    choice.addEventListener("click", () => {
        if (button.disabled) return;

        const suggestions = moodProducts[choice.dataset.mood]
            .filter(index => index !== current);

        const selected = suggestions[
            Math.floor(Math.random() * suggestions.length)
        ];

        moodPanel.hidden = true;
        moodToggle.setAttribute("aria-expanded", "false");

        goToProduct(selected);
    });
});
(() => {
    const cup = document.getElementById("productImage");
    const scene = document.querySelector("main");

    if (!cup || !scene) return;

    if (!window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    ).matches) return;

    scene.style.perspective = "1000px";

    scene.addEventListener("pointermove", (e) => {

        if (e.pointerType !== "mouse" || e.buttons || button.disabled) {
            cup.style.rotate = "none";
            return;
        }

        const rect = scene.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const angle = Math.hypot(x, y) * 75;

        cup.style.rotate = angle > 0.1
            ? `${-y} ${x} 0 ${angle}deg`
            : "none";
    });

    scene.addEventListener("pointerleave", () => {
        cup.style.rotate = "none";
    });

    scene.addEventListener("pointerdown", () => {
        cup.style.rotate = "none";
    });
})();
(() => {
    const scene = document.querySelector("main");

    if (!scene) return;

    if (!window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    ).matches) return;

    const light = document.createElement("div");

    light.setAttribute("aria-hidden", "true");

    if (getComputedStyle(scene).position === "static") {
        scene.style.position = "relative";
    }

    Object.assign(light.style, {
        position: "absolute",
        inset: "0",
        pointerEvents: "none",
        zIndex: "5",
        opacity: "0",
        mixBlendMode: "screen",
        transition: "opacity 0.5s ease"
    });

    scene.appendChild(light);

    scene.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse" || e.buttons) {
            light.style.opacity = "0";
            return;
        }

        const rect = scene.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        light.style.background = `
            radial-gradient(
                circle 240px at ${x}px ${y}px,
                rgba(255, 218, 160, .40),
                transparent 100%
            )
        `;

        light.style.opacity = "1";
    });

    scene.addEventListener("pointerleave", () => {
        light.style.opacity = "0";
    });
})();
(() => {
    const pairing = document.createElement("section");

    pairing.className = "nahel-pairing";

    productList.after(pairing);

    const pairings = [
        22, 22, 23, 24, 23, 22, 24,
        21, 21, 24, 23, 22, 24, 23,
        25, 22, 23, 23, 5, 7, 5,
        11, 0, 10, 9, 7, 5
    ];

    function renderPairing() {

        const index = pairings[current];

        const first = products[current];
        const second = products[index];

        pairing.innerHTML = `
            <h3>✦ كمّل مزاجك</h3>

            <div class="pairing-items">
                <img src="assets/p${first[3]}.webp"
                     alt="${first[0]}">

                <span>+</span>

                <img src="assets/p${second[3]}.webp"
                     alt="${second[0]}">
            </div>

            <p>${first[1]} + ${second[1]}</p>

          <strong>
    <small>السعر الإجمالي</small>
    ${first[2] + second[2]} ريال
</strong>  

            <button type="button">
                اكتشف المنتج المقترح
            </button>
        `;

        pairing.querySelector("button").onclick = () => {
            goToProduct(index);
        };
    }

    renderPairing();

    new MutationObserver(renderPairing).observe(image, {
        attributes: true,
        attributeFilter: ["src"]
    });
})();
function focusSelectedProduct() {
    requestAnimationFrame(() => {
        const selected = productList.querySelector(".selected");

        if (!selected) return;

        const listRect = productList.getBoundingClientRect();
        const cardRect = selected.getBoundingClientRect();

        const offset =
            cardRect.left + cardRect.width / 2 -
            listRect.left - listRect.width / 2;

        productList.scrollTo({
            left: productList.scrollLeft + offset,
            behavior: "auto"
        });
    });
}

new MutationObserver(focusSelectedProduct).observe(productList, {
    childList: true
});

focusSelectedProduct();
// NAHEL - Premium Matcha Reveal
(() => {
  const cup = document.getElementById("productImage");
  if (!cup) return;

  let scene = null;
  let timer;
  let lastSrc = "";
  let run = 0;

  const ingredients = [
    ["matcha-powder.png", -0.85, -0.35, 0.32],
    ["tea-leaves.png", 0.85, -0.35, 0.32],
    ["ice-cubes.png", 0.55, -0.65, 0.34],
    ["milk-splash.png", -0.75, 0.15, 0.42]
  ];

  function reset() {
    run++;
    clearTimeout(timer);
    if (scene) scene.remove();
    scene = null;
  }

  async function play() {
    const src = cup.src;
    if (src === lastSrc) return;
    lastSrc = src;

    reset();
    const token = run;

    if (!new URL(src).pathname.endsWith("/p34.webp")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const images = ingredients.map(([file]) => {
      const img = new Image();
      img.src = "assets/" + file;
      return img;
    });

    try {
      await Promise.all(images.map(img => img.decode()));
      await cup.decode();
    } catch {
      return;
    }

    if (token !== run || cup.src !== src) return;

    scene = document.createElement("div");
    scene.setAttribute("aria-hidden", "true");

    Object.assign(scene.style, {
      position: "fixed",
      pointerEvents: "none",
      zIndex: "20",
      overflow: "visible"
    });

    document.documentElement.appendChild(scene);

    const currentScene = scene;

    function align() {
      if (scene !== currentScene) return;

      const r = cup.getBoundingClientRect();

      Object.assign(currentScene.style, {
        left: r.left + "px",
        top: r.top + "px",
        width: r.width + "px",
        height: r.height + "px"
      });

      requestAnimationFrame(align);
    }

    align();

    ingredients.forEach(([file, x, y, size], i) => {
      const img = images[i];
      img.alt = "";

      const mobile = window.innerWidth <= 600;
      const distance = mobile ? 0.7 : 1;

      Object.assign(img.style, {
        position: "absolute",
        left: "50%",
        top: "35%",
        width: size * 100 + "%",
        height: "auto",
        opacity: "0",
        pointerEvents: "none"
      });

      scene.appendChild(img);

      const w = cup.getBoundingClientRect().width;
      const dx = x * w * distance;
      const dy = y * w * distance;

      img.animate([
        {
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.2)",
          offset: 0
        },
        {
          opacity: 1,
          transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(1)`,
          offset: 0.4
        },
        {
          opacity: 1,
          transform: `translate(-50%, -50%) translate(${dx}px, ${dy - 8}px) scale(1.04)`,
          offset: 0.6
        },
        {
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.2)",
          offset: 1
        }
      ], {
        duration: 3000,
        delay: i * 120,
        easing: "ease-in-out",
        fill: "both"
      });
    });

    timer = setTimeout(reset, 3500);
  }

  new MutationObserver(play).observe(cup, {
    attributes: true,
    attributeFilter: ["src"]
  });

  window.addEventListener("resize", reset);

  play();
})();
