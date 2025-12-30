/*=============== SHOW MENU ===============*/
const menuNav = document.getElementById("nav-menu"),
  toggleNav = document.getElementById("nav-toggle"),
  closeNav = document.getElementById("nav-close");

/* Menu show */
toggleNav.addEventListener("click", () => {
  menuNav.classList.add("show-menu");
});

/* Menu hidden */
closeNav.addEventListener("click", () => {
  menuNav.classList.remove("show-menu");
});

/*=============== SEARCH ===============*/
const searchBox = document.getElementById("search"),
  btnSearch = document.getElementById("search-btn"),
  closeSearch = document.getElementById("search-close");

/* Search show */
btnSearch.addEventListener("click", () => {
  searchBox.classList.add("show-search");
});

/* Search hidden */
closeSearch.addEventListener("click", () => {
  searchBox.classList.remove("show-search");
});

/*=============== LOGIN ===============*/
const loginModal = document.getElementById("login"),
  btnLogin = document.getElementById("login-btn"),
  closeLogin = document.getElementById("login-close");

/* Login show */
btnLogin.addEventListener("click", () => {
  loginModal.classList.add("show-login");
});

/* Login hidden */
closeLogin.addEventListener("click", () => {
  loginModal.classList.remove("show-login");
});

const allSelected = document.querySelectorAll(".selected");

allSelected.forEach((selectedElement) => {
  const containerOptions = selectedElement.previousElementSibling;
  const boxSearch = selectedElement.nextElementSibling;

  const listOptions = containerOptions.querySelectorAll(".option");

  selectedElement.addEventListener("click", () => {
    if (containerOptions.classList.contains("active")) {
      containerOptions.classList.remove("active");
    } else {
      let activeCurrent = document.querySelector(".options-container.active");

      if (activeCurrent) {
        activeCurrent.classList.remove("active");
      }

      containerOptions.classList.add("active");
    }

    boxSearch.value = "";
    filterOptions("");

    if (containerOptions.classList.contains("active")) {
      boxSearch.focus();
    }
  });

  listOptions.forEach((optionItem) => {
    optionItem.addEventListener("click", () => {
      selectedElement.innerHTML = optionItem.querySelector("label").innerHTML;
      containerOptions.classList.remove("active");
    });
  });

  boxSearch.addEventListener("keyup", function (e) {
    filterOptions(e.target.value);
  });

  const filterOptions = (termSearch) => {
    termSearch = termSearch.toLowerCase();
    listOptions.forEach((option) => {
      let label =
        option.firstElementChild.nextElementSibling.innerText.toLowerCase();
      if (label.indexOf(termSearch) != -1) {
        option.style.display = "block";
      } else {
        option.style.display = "none";
      }
    });
  };
});







