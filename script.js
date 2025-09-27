document.addEventListener("DOMContentLoaded", () => {
  const viewAllBtn = document.getElementById("viewAllBtn");
  const hideBtn = document.getElementById("hideBtn");
  const gallery = document.getElementById("gallery");

  viewAllBtn.addEventListener("click", () => {
    gallery.classList.remove("hidden");
    viewAllBtn.style.display = "none";
  });

  hideBtn.addEventListener("click", () => {
    gallery.classList.add("hidden");
    viewAllBtn.style.display = "inline-block";
  });
});
