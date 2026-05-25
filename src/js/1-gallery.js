import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const images = [
  {
    preview: "https://images.pexels.com/photos/1655329/pexels-photo-1655329.jpeg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/1655329/pexels-photo-1655329.jpeg?auto=compress&cs=tinysrgb&w=1280",
    description: "Party Time",
  },
  {
    preview: "https://images.pexels.com/photos/2224740/pexels-photo-2224740.jpeg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/2224740/pexels-photo-2224740.jpeg?auto=compress&cs=tinysrgb&w=1280",
    description: "Snow and People",
  },
  {
    preview: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=1280",
    description: "Mountain Lake Sailing",
  },
  {
    preview: "https://images.pexels.com/photos/36717/amazing-animal-beautiful-beautifull.jpg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/36717/amazing-animal-beautiful-beautifull.jpg?auto=compress&cs=tinysrgb&w=1280",
    description: "Sunset",
  },
  {
    preview: "https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1280",
    description: "Autumn Road",
  },
  {
    preview: "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=1280",
    description: "Alpine Valley",
  },
  {
    preview: "https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg?auto=compress&cs=tinysrgb&w=1280",
    description: "Nature Landscape",
  },
  {
    preview: "https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=1280",
    description: "Park At Autumn",
  },
  {
    preview: "https://images.pexels.com/photos/1408221/pexels-photo-1408221.jpeg?auto=compress&cs=tinysrgb&w=300",
    original: "https://images.pexels.com/photos/1408221/pexels-photo-1408221.jpeg?auto=compress&cs=tinysrgb&w=1280",
    description: "Flower Blooms",
  }
];

const galleryContainer = document.querySelector(".gallery");

// Створення карток за новим шаблоном (класи gallery-link та gallery-image)
const galleryMarkup = images
  .map(({ preview, original, description }) => {
    return `
      <li class="gallery-item">
        <a class="gallery-link" href="${original}">
          <img class="gallery-image" src="${preview}" alt="${description}" />
        </a>
      </li>
    `;
  })
  .join("");

galleryContainer.innerHTML = galleryMarkup;

// Ініціалізація без прослуховування кліків вручну
new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
  captionPosition: "bottom",
});