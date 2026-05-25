const STORAGE_KEY = "feedback-form-state";

// Об'єкт для відстеження стану полів (поза функціями)
const formData = {
  email: "",
  message: "",
};

const form = document.querySelector(".feedback-form");

// 1. Завантаження даних зі сховища при старті сторінки
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  try {
    const parsedData = JSON.parse(savedData);
    
    // Заповнюємо об'єкт formData та інтерфейс, захищаючись від undefined
    formData.email = parsedData.email?.trim() || "";
    formData.message = parsedData.message?.trim() || "";

    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
  } catch (error) {
    console.error("Error parsing localStorage data:", error);
  }
}

// 2. Слухач подій введення через делегування
form.addEventListener("input", (event) => {
  const { name, value } = event.target;

  // Записуємо як є, щоб користувач міг ставити пробіли в процесі введення
  formData[name] = value;

  // У сховище зберігаємо версію БЕЗ пробілів по краях (вимога ТЗ)
  const dataToSave = {
    email: formData.email.trim(),
    message: formData.message.trim(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
});

// 3. Обробка відправки форми
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Валідація строго після trim, щоб користувач не обійшов перевірку просто пробілами
  const currentEmail = formData.email.trim();
  const currentMessage = formData.message.trim();

  if (currentEmail === "" || currentMessage === "") {
    alert("Fill please all fields");
    return;
  }

  // Виводимо в консоль чистий об'єкт з актуальними значеннями
  console.log("Form Submitted State:", {
    email: currentEmail,
    message: currentMessage,
  });

  // Повне очищення сховища, об'єкта та інтерфейсу
  localStorage.removeItem(STORAGE_KEY);
  formData.email = "";
  formData.message = "";
  form.reset();
});