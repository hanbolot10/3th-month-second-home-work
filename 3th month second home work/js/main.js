const correctPassword = "skystar"; 

const input = document.getElementById("passwordInput");
const button = document.getElementById("loginBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {

    if (input.value.length < 5) {
        message.textContent = "Пароль должен быть не менее 5 символов";
        return;
    }

    if (input.value === correctPassword) {
        message.textContent = "Вы вошли в систему";
    } else {
        message.textContent = "Неверный пароль. Попробуйте снова";
    }

});