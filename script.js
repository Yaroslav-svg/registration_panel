
const form = document.querySelector("#registrationForm");
const submitButton = document.querySelector("#submitButton");
const formNote = document.querySelector("#formNote");
const toggle = document.querySelector("#togglePassword");

// Отримання полів форми
const fields = {
    firstName: {
        input: document.querySelector("#firstName"),
        message: document.querySelector("#firstNameMessage")
    },

    surname: {
        input: document.querySelector("#surname"),
        message: document.querySelector("#surnameMessage")
    },

    email: {
        input: document.querySelector("#email"),
        message: document.querySelector("#emailMessage")
    },

    password: {
        input: document.querySelector("#password"),
        message: document.querySelector("#passwordMessage")
    }
};

// Перевірка імені та прізвища
const namePattern =
    /^[A-Za-zА-Яа-яІіЇїЄєҐґ]+(?:[-'][A-Za-zА-Яа-яІіЇїЄєҐґ]+)*$/;

function nameError(value) {
    if (!value.trim()) {
        return "Поле обов'язкове для заповнення.";
    }

    if (!/^[A-ZА-ЯІЇЄҐ]/.test(value)) {
        return "Має починатися з великої літери.";
    }

    if (!namePattern.test(value)) {
        return "Допускаються лише українські чи англійські літери.";
    }

    return "";
}

// Перевірка електронної пошти
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function emailError(value) {
    if (!value.trim()) {
        return "Електронна пошта обов'язкова.";
    }

    if (!emailPattern.test(value.trim())) {
        return "Невірний формат e-mail.";
    }

    return "";
}

// Перевірка пароля
function passwordError(value) {
    const errors = [];

    if (!value) {
        errors.push("Пароль обов'язковий.");
    } else {
        if (value.length < 8) {
            errors.push("Мінімум 8 символів.");
        }

        if (!/[A-ZА-ЯІЇЄҐ]/.test(value)) {
            errors.push("Додайте велику літеру.");
        }

        if (!/[a-zа-яіїєґ]/.test(value)) {
            errors.push("Додайте маленьку літеру.");
        }

        if (!/[0-9]/.test(value)) {
            errors.push("Додайте цифру.");
        }

        if (!/[^A-Za-zА-Яа-яІіЇїЄєҐґ0-9]/.test(value)) {
            errors.push("Додайте спеціальний символ.");
        }
    }

    return errors.join(" ");
}

// Об'єкт із правилами валідації
const validators = {
    firstName: nameError,
    surname: nameError,
    email: emailError,
    password: passwordError
};

// Перевірка окремого поля
function validateField(key) {
    const field = fields[key];

    const error = validators[key](field.input.value);

    field.message.textContent = error;

    field.input.classList.toggle("invalid", !!error);

    field.input.classList.toggle(
        "valid",
        !error && !!field.input.value
    );

    field.input.setAttribute("aria-invalid", String(!!error));

    return !error;
}

// Перевірка всіх полів та стану кнопки
function updateButton() {
    const valid = Object.keys(fields).every(key => {
        const value = fields[key].input.value;

        return value.length > 0 &&
            validators[key](value) === "";
    });

    submitButton.disabled = !valid;

    formNote.textContent = valid
        ? "Усі поля заповнені правильно. Можна надсилати форму."
        : "Заповніть усі поля відповідно до вимог.";
}

// Жива валідація під час введення
Object.keys(fields).forEach(key => {
    fields[key].input.addEventListener("input", () => {
        validateField(key);
        updateButton();
    });
});

// Показування та приховування пароля
toggle.addEventListener("click", () => {
    const input = fields.password.input;

    const show = input.type === "password";

    input.type = show ? "text" : "password";

    toggle.textContent = show ? "Приховати" : "Показати";

    toggle.setAttribute("aria-pressed", String(show));
});

// Обробка відправлення форми
form.addEventListener("submit", event => {
    event.preventDefault();

    const valid = Object.keys(fields)
        .map(validateField)
        .every(Boolean);

    updateButton();

    if (!valid) {
        return;
    }

    const data = {
        firstName: fields.firstName.input.value.trim(),
        surname: fields.surname.input.value.trim(),
        email: fields.email.input.value.trim(),
        password: fields.password.input.value
    };

    console.log("Дані форми:", data);

    alert(
        `Дані успішно перевірено!\n` +
        `Ім’я: ${data.firstName}\n` +
        `Прізвище: ${data.surname}\n` +
        `E-mail: ${data.email}\n` +
        `Пароль: прийнято`
    );

    form.reset();

    Object.keys(fields).forEach(key => {
        fields[key].input.classList.remove("valid", "invalid");
        fields[key].message.textContent = "";
        fields[key].input.removeAttribute("aria-invalid");
    });

    fields.password.input.type = "password";

    toggle.textContent = "Показати";
    toggle.setAttribute("aria-pressed", "false");

    updateButton();
});

updateButton();
