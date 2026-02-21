const currentYearElement = document.getElementById("year");
const lastUpdatedElement = document.getElementById("last-updated");

if (currentYearElement) {
  currentYearElement.textContent = String(new Date().getFullYear());
}

if (lastUpdatedElement) {
  lastUpdatedElement.textContent = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  if (!button || !answer) {
    return;
  }

  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    faqItems.forEach((faqItem) => {
      faqItem.classList.remove("is-open");
      const q = faqItem.querySelector(".faq-question");
      const a = faqItem.querySelector(".faq-answer");

      if (q) {
        q.setAttribute("aria-expanded", "false");
      }

      if (a) {
        a.style.maxHeight = "0";
      }
    });

    if (!isOpen) {
      item.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});
