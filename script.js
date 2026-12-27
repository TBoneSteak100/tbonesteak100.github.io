const button = document.querySelector("#theme-button");
 
function updateButtonText() {
  if (document.body.classList.contains("dark")) {
    button.textContent = "☀️ Light mode";
  } else {
    button.textContent = "🌙 Dark mode";
  }
}
 
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}
updateButtonText();
 
button.addEventListener("click", function () {
  document.body.classList.toggle("dark");
 
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
 
  updateButtonText();
});


const revealItems = document.querySelectorAll("section, .project");
 
const observer = new IntersectionObserver(function (entries) {
 
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
 
revealItems.forEach(function (item) {
  item.classList.add("reveal");
  observer.observe(item);
});
 
 
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project");
 
filterButtons.forEach(function (clickedButton) {
  clickedButton.addEventListener("click", function () {
 
    const chosen = clickedButton.dataset.filter;
 
    filterButtons.forEach(function (button) {
      button.classList.remove("active");     
    });
    clickedButton.classList.add("active");   
 
    // 3. Show or hide each card.
    projectCards.forEach(function (card) {
      const categories = card.dataset.category.split(" ");
 
      if (chosen === "all" || categories.includes(chosen)) {
        card.classList.remove("hidden");     
      } else {
        card.classList.add("hidden");        
      }
    });
 
  });
});
 

const profilePhoto = document.querySelector("#profile-photo");
const photoViewer = document.querySelector("#photo-viewer");
 
if (profilePhoto && photoViewer) {
 
  profilePhoto.addEventListener("click", function () {
    photoViewer.showModal();
  });
 
  photoViewer.addEventListener("click", function () {
    photoViewer.close();
  });
}
 