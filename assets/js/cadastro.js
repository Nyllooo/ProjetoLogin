const formCadastro = document.querySelector(".cadastro_form")

formCadastro.addEventListener("submit", (event) => {

     event.preventDefault();

     //guardar o valor do campo email em uma const chamada emailcadastro
     const emailCadastro = document.getElementById("login-email").value;

     //salvar no localstorage o email do usuario
     localStorage.setItem("emailCadastrado", emailCadastro);

     //guardar o valor do campo passwordCadastro em uma const chamada

     const passwordCadastro = document.getElementById("login-pass").value;
     localStorage.setItem("senhaCadastrada", passwordCadastro);

     const passwordCadastroConfirm = document.getElementById
     ("login-pass-confirm");     

     if (passwordCadastro === passwordCadastroConfirm) {
          
          alert("cadastro realizado com sucesso!");

          localStorage.setItem("emailCadastrado", emailCadastro);
          localStorage.setItem("senhaCadastrada", passwordCadastro);

          window.location.href = "../index.html";
     } else {
          
          alert("As senhas não são iguais!!!");
     }
});