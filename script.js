const name = document.querySelector("#name");

requestAnimationFrame(() => {
  name.classList.add("is-ready");
});
