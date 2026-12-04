
/* =========================
   MENU MOBILE
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const mobileMenu = document.querySelector(".mobile-menu");
const menuOverlay = document.querySelector(".menu-overlay");

// Só configura o menu se os elementos existirem.
if (menuToggle && menuClose && mobileMenu && menuOverlay) {

    function fecharMenu() {
        mobileMenu.classList.remove("active");
        menuOverlay.classList.remove("active");
    }

    // Abrir menu
    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.add("active");
        menuOverlay.classList.add("active");
    });

    // Fechar pelo botão X
    menuClose.addEventListener("click", fecharMenu);

    // Fechar clicando fora
    menuOverlay.addEventListener("click", fecharMenu);

    // Fechar ao clicar em um link
    const menuLinks = document.querySelectorAll(".mobile-menu a");

    menuLinks.forEach(link => {
        link.addEventListener("click", fecharMenu);
    });
}


/* =========================
   LIGHTBOX DA GALERIA
========================= */

const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");

// Só configura o lightbox quando a página possui todos os elementos.
if (galleryItems.length > 0 && lightbox && lightboxImg && lightboxClose) {

    // Abrir imagem ampliada
    galleryItems.forEach(img => {
        img.addEventListener("click", () => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || "Imagem ampliada";
            lightbox.classList.add("active");
        });
    });

    // Fechar lightbox
    function fecharLightbox() {
        lightbox.classList.remove("active");
    }

    lightboxClose.addEventListener("click", fecharLightbox);

    // Fechar clicando fora da imagem
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            fecharLightbox();
        }
    });

    // Fechar apertando ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            fecharLightbox();
        }
    });
}
