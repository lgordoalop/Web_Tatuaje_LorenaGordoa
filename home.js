const artworks = {
  andrea: {
    name: "Andrea Arroniz",
    images: ["img/img/tattoo_andrea.jpg", "img/img/tattoo_andrea_2.jpg"]
  },
  enrique: {
    name: "Enrique Rodriguez",
    images: ["img/img/tattoo_enrique.jpg", "img/img/tattoo_enrique_2.jpg"]
  },
  rosario: {
    name: "Rosario Fernández",
    images: ["img/img/tatoo_rosario.jpg", "img/img/tatoo_rosario_2.jpg"]
  }
};

function openArtwork(artist) {
  const artworkPage = `obras.html?artista=${encodeURIComponent(artist)}`;
  window.open(artworkPage, "_blank", "noopener");
}

document.querySelectorAll("[data-artist]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (link.hasAttribute("data-gallery-image")) {
      const image = link.matches("img") ? link : link.querySelector("img");
      showGalleryImage(image, link.dataset.artist);
      return;
    }
    openArtwork(link.dataset.artist);
  });
});

document.querySelectorAll("[data-gallery-style-filter]").forEach((filter) => {
  const gallery = filter.closest("[data-gallery-style-scope]");
  const items = gallery.querySelectorAll("[data-gallery-style-item]");
  const updateGallery = () => {
    items.forEach((item) => {
      const styles = item.dataset.galleryStyleItem.split(" ");
      item.hidden = filter.value !== "all" && !styles.includes(filter.value);
    });
  };

  filter.addEventListener("change", updateGallery);
  updateGallery();
});

const appointmentForm = document.querySelector("#appointment-form");

if (appointmentForm) {
  const appointmentDate = appointmentForm.querySelector("#appointment-date");
  const appointmentStatus = appointmentForm.querySelector("#appointment-form-status");
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  appointmentDate.min = today.toISOString().slice(0, 10);

  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    appointmentStatus.textContent = "Los campos son válidos, pero la solicitud no se ha enviado porque el sitio aún no está conectado a un sistema de reservas.";
    appointmentStatus.hidden = false;
  });

  appointmentForm.addEventListener("input", () => {
    appointmentStatus.hidden = true;
  });
}

const academyAccessForm = document.querySelector("#academy-access-form");

if (academyAccessForm) {
  const academyAccessStatus = academyAccessForm.querySelector("#academy-access-status");
  academyAccessForm.addEventListener("submit", (event) => {
    event.preventDefault();
    academyAccessStatus.textContent = "El formulario está completo, pero el acceso aún no está conectado a un sistema de usuarios.";
    academyAccessStatus.hidden = false;
  });

  academyAccessForm.addEventListener("input", () => {
    academyAccessStatus.hidden = true;
  });
}

function showGalleryImage(image, artist) {
  const artwork = artworks[artist];
  const lightbox = document.querySelector("#gallery-lightbox");
  const lightboxImage = lightbox.querySelector("#gallery-lightbox-image");
  const artistLink = lightbox.querySelector("#gallery-lightbox-artist");

  lightbox.querySelector("#gallery-lightbox-title").textContent = artwork.name;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  artistLink.href = `obras.html?artista=${encodeURIComponent(artist)}`;
  lightbox.showModal();
  document.body.classList.add("gallery-lightbox-open");
}

const galleryLightbox = document.querySelector("#gallery-lightbox");

if (galleryLightbox) {
  galleryLightbox.addEventListener("close", () => {
    document.body.classList.remove("gallery-lightbox-open");
  });

  galleryLightbox.querySelector(".gallery-lightbox-close").addEventListener("click", () => {
    galleryLightbox.close();
  });

  galleryLightbox.addEventListener("click", (event) => {
    if (event.target === galleryLightbox) {
      galleryLightbox.close();
    }
  });
}

const artworkPage = document.querySelector("[data-artwork-page]");

if (artworkPage) {
  const artist = new URLSearchParams(window.location.search).get("artista");
  const artwork = artist && Object.prototype.hasOwnProperty.call(artworks, artist)
    ? artworks[artist]
    : null;

  if (artwork) {
    document.title = `Obra de ${artwork.name} | Tatoo Studio`;
    document.querySelector("#artist-name").textContent = `Obra de ${artwork.name}`;
    const images = document.querySelector("#artwork-images");
    artwork.images.forEach((source, index) => {
      const image = document.createElement("img");
      image.src = source;
      image.alt = index === 0
        ? `Tatuaje realizado por ${artwork.name}`
        : `Otro tatuaje realizado por ${artwork.name}`;
      image.className = "img-fluid rounded shadow";
      image.addEventListener("error", () => {
        image.hidden = true;
        if (!images.querySelector("img:not([hidden])")) {
          document.querySelector("#artwork-error").hidden = false;
        }
      });
      images.append(image);
    });
  } else {
    document.querySelector("#artist-name").textContent = "Obra no disponible";
    document.querySelector("#artwork-error").hidden = false;
  }
}
