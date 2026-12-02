const filterBtns = Array.from(document.getElementsByClassName("category-btn"));

filterBtns.forEach((btn) => {
  btn.onclick = function () {
    filterBtns.forEach((btn) => {
      btn.classList.remove("active");
    });

    this.classList.add("active");
  };
});
