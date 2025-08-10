let Btn = document.querySelector("#features-list");
let list = document.querySelector("#toggle-list");

Btn.addEventListener("click", (e) => {
  e.stopPropagation();

  if (list.classList.contains("hidden")) {
    list.classList.remove("hidden", "translate-x-[150%]");
  } else {
    list.classList.add("hidden", "translate-x-[150%]");
  }
});

document.addEventListener("click", (e) => {
  if (!Btn.contains(e.target) && !list.contains(e.target)) {
    list.classList.add("hidden", "translate-x-[150%]");
  }
});

//  animation
AOS.init({
  duration: 800,
  once: false,
  mirror: true,
});
//
