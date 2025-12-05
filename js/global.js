// Language Dropdown Logic
const languageTrigger = document.getElementById("language-trigger");
const languageDropdown = document.getElementById("language-dropdown");
const currentLanguageSpan = document.getElementById("current-language");

languageTrigger.addEventListener("click", function () {
  languageDropdown.classList.toggle("show");
});

document.querySelectorAll(".lang-option").forEach((option) => {
  option.addEventListener("click", function (e) {
    e.preventDefault();
    const langName = this.textContent;

    currentLanguageSpan.textContent = langName.includes("(Arabic)")
      ? "العربية"
      : langName;

    languageDropdown.classList.remove("show");
  });
});
// Language Dropdown Logic

const forms = document.querySelectorAll("form input");

forms.forEach((el) => {
  el.removeAttribute("required");
});
