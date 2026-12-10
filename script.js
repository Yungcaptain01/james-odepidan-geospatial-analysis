// Hide any map whose image is missing; show a note if none load
const gallery = document.getElementById("geoGallery");
gallery.querySelectorAll("img").forEach(img =>
  img.addEventListener("error", () => {
    img.closest("figure").remove();
    if (!gallery.querySelector("figure")) gallery.innerHTML = "<p class='caption'>Images coming soon.</p>";
  }));
document.getElementById("year").textContent = new Date().getFullYear();
