const images = [
    {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600",
        title: "Beautiful Nature"
    },
    {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600",
        title: "Beautiful Beach"
    },
    {
        url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
        title: "Beautiful Night"
    }
];

let currentIndex = 0;

const slider = document.querySelector(".slider");
const title = document.getElementById("title");

function showSlide(index) {
    slider.style.backgroundImage =
        `url("${images[index].url}")`;

    title.textContent = images[index].title;
}

document.getElementById("next").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
});

document.getElementById("prev").addEventListener("click", () => {
    currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    showSlide(currentIndex);
});

// Automatic slider every 4 seconds
setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
}, 4000);

showSlide(currentIndex);