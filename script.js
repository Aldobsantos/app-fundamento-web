// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const loginResult = document.getElementById("loginResult");

    let valid = true;

    // Validação de e-mail
    const emailError = document.getElementById("loginEmailError");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.match(emailPattern)) {
      emailError.textContent = "Digite um e-mail válido.";
      valid = false;
    } else {
      emailError.textContent = "";
    }

    // Validação de senha
    const passwordError = document.getElementById("loginPasswordError");
    if (password.length < 6) {
      passwordError.textContent = "Senha deve ter pelo menos 6 caracteres.";
      valid = false;
    } else {
      passwordError.textContent = "";
    }

    if (valid) {
      // Exibir no console
      console.log("===== LOGIN =====");
      console.log("E-mail:", email);
      console.log("Senha:", password);

      // Exibir na página
      loginResult.innerHTML = `
        <strong>Dados inseridos:</strong><br>
        E-mail: ${email}<br>
        Senha: ${password}
      `;
    }
  });
}

// CADASTRO
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const registerResult = document.getElementById("registerResult");

    let valid = true;

    if (password !== confirmPassword) {
      document.getElementById("confirmPasswordError").textContent = "As senhas não coincidem.";
      valid = false;
    } else {
      document.getElementById("confirmPasswordError").textContent = "";
    }

    if (valid) {
      // Exibir no console
      console.log("===== CADASTRO =====");
      console.log("Nome:", name);
      console.log("E-mail:", email);
      console.log("Telefone:", phone);
      console.log("Senha:", password);

      // Exibir na página
      registerResult.innerHTML = `
        <strong>Dados inseridos:</strong><br>
        Nome: ${name}<br>
        E-mail: ${email}<br>
        Telefone: ${phone}<br>
        Senha: ${password}
      `;
    }
  });
}
