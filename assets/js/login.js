const formLogin = document.querySelector(".Login_form");

let tentativas = 0;

formLogin.addEventListener("submit", (event) => {

  event.preventDefault();

  const emailLogin = document.getElementById("login-email").value;
  const passwordLogin = document.getElementById("login-pass").value;

  //Verificação de E-Mail e Login
  const emailCadastrado = localStorage.getItem("emailCadastrado");
  const passwordCadastrado = localStorage.getItem("emailCadastrada");

  if (emailLogin.toLowerCase() === emailCadastrado.toLowerCase() && passwordLogin === passwordCadastrado) {

    alert("Login realizado com sucesso!!!")
  } else {

    alert("Login NÃO realizado!")

    tentativas++;

    alert(`tentativas ${tentativas}/3`);

    if (tentativas === 3) {

      alert("Senha bloqueada: sem tentativas restantes");
      formLogin.reset();
      tentativas = 0;
      window.location.href = "pages/cadastro.html"
    }
  }

});