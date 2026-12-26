// Все данные объектов из макета находятся в одном массиве.
const slides = [
    {
        city: "Rostov-on-Don\nLCD admiral",
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
        image: "images/admiral.png",
        alt: "Living room in Rostov-on-Don, Admiral",
        cropped: false
    },
    {
        city: "Sochi\nThieves",
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
        image: "images/sochi.png",
        alt: "Living room in Sochi, Thieves",
        cropped: false
    },
    {
        city: "Rostov-on-Don\nPatriotic",
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
        image: "images/patriotic.png",
        alt: "Living room in Rostov-on-Don, Patriotic",
        cropped: true
    }
];

const slider = document.querySelector(".slider");
const city = slider.querySelector("#project-city");
const area = slider.querySelector("#project-area");
const time = slider.querySelector("#project-time");
const cost = slider.querySelector("#project-cost");
const image = slider.querySelector("#project-image");
const links = slider.querySelectorAll(".slider__link");
const dots = slider.querySelectorAll(".slider__dot");
const prev = slider.querySelector(".slider__arrow--prev");
const next = slider.querySelector(".slider__arrow--next");

let currentIndex = 0;

// Единственная функция переключения: обновляет данные, фото и активные состояния.
function showSlide(index) {
    currentIndex = (index % slides.length + slides.length) % slides.length;
    const slide = slides[currentIndex];

    city.textContent = slide.city;
    area.textContent = slide.area;
    time.textContent = slide.time;
    cost.textContent = slide.cost;
    image.src = slide.image;
    image.alt = slide.alt;
    image.classList.toggle("is-cropped", slide.cropped);

    [...links, ...dots].forEach((element) => {
        const isActive = Number(element.dataset.index) === currentIndex;
        element.classList.toggle("is-active", isActive);
        if (isActive) {
            element.setAttribute("aria-current", "true");
        } else {
            element.removeAttribute("aria-current");
        }
    });
}

prev.addEventListener("click", () => showSlide(currentIndex - 1));
next.addEventListener("click", () => showSlide(currentIndex + 1));

[...links, ...dots].forEach((element) => {
    element.addEventListener("click", (event) => {
        event.preventDefault();
        showSlide(Number(element.dataset.index));
    });
});

// Дополнительное управление клавиатурой, когда фокус внутри слайдера.
slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(currentIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
});

// Предзагрузка фотографий, чтобы первое переключение не задерживалось.
slides.forEach((slide) => {
    const preload = new Image();
    preload.src = slide.image;
});

showSlide(0);
