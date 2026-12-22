const toggle = document.getElementById("menu-toggle");

if (toggle) {
  toggle.addEventListener("change", () => {
    document.body.classList.toggle("no-scroll", toggle.checked);
  });
}

const navlinks = document.querySelectorAll(".navlink");
const tabs = document.querySelectorAll(".content");

navlinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    navlinks.forEach((l) => {
      l.classList.toggle("active", l === link);
    });

    const tabName = link.dataset.tab;
    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.id === tabName);
    });
    
  });
});
