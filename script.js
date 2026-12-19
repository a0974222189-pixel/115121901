const dateInput = document.getElementById("dateInput");
const experienceSelect = document.getElementById("experienceSelect");
const timeSelect = document.getElementById("timeSelect");
const guestSelect = document.getElementById("guestSelect");
const bookingForm = document.getElementById("bookingForm");
const resultDialog = document.getElementById("resultDialog");
const bookingSummary = document.getElementById("bookingSummary");

const today = new Date();
const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

dateInput.min = formatDate(today);
dateInput.value = formatDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7));

document.querySelectorAll("[data-scroll-booking]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

document.querySelectorAll("[data-experience]").forEach((button) => {
  button.addEventListener("click", () => {
    experienceSelect.value = button.dataset.experience;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const date = new Date(`${dateInput.value}T00:00:00`);
  const dateText = date.toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  if (!timeSelect.value) {
    timeSelect.setCustomValidity("請選擇預約時段");
    timeSelect.reportValidity();
    return;
  }

  timeSelect.setCustomValidity("");
  bookingSummary.innerHTML = `
    <strong>${experienceSelect.value}</strong><br>
    ${dateText}<br>
    時間：${timeSelect.value}　人數：${guestSelect.value} 位
  `;
  resultDialog.showModal();
});

timeSelect.addEventListener("change", () => timeSelect.setCustomValidity(""));

resultDialog.querySelector(".dialog-close").addEventListener("click", () => resultDialog.close());
resultDialog.querySelector(".dialog-confirm").addEventListener("click", () => resultDialog.close());

resultDialog.addEventListener("click", (event) => {
  const bounds = resultDialog.getBoundingClientRect();
  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;
  if (outside) resultDialog.close();
});
