document.querySelectorAll(".action").forEach((button) => {
  button.addEventListener("click", () => {
    button.blur();
  });
});

// Chiqish tugmalari: sahifani yopishga urinadi.
// Brauzerlar faqat skript ochgan oynani window.close() bilan yopishga ruxsat beradi,
// shuning uchun yopilmasa, bo'sh sahifaga o'tkazamiz.
document
  .querySelectorAll(".action.secondary, .action.primary")
  .forEach((button) => {
    button.addEventListener("click", () => {
      window.close();
      setTimeout(() => {
        window.location.replace("about:blank");
      }, 150);
    });
  });
