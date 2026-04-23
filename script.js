// Cadastro
document.getElementById("cadastroForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("cadNome").value;
  const email = document.getElementById("cadEmail").value;
  const senha = document.getElementById("cadSenha").value;

  const usuario = {
    nome: nome,
    email: email,
    senha: senha
  };

  // Salva no navegador
  localStorage.setItem("usuario", JSON.stringify(usuario));

  document.getElementById("mensagem").textContent = "Cadastro realizado!";
  this.reset();
});


// Login
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const senha = document.getElementById("loginSenha").value;

  const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));

  if (!usuarioSalvo) {
    document.getElementById("mensagem").textContent = "Nenhum usuário cadastrado!";
    return;
  }

  if (email === usuarioSalvo.email && senha === usuarioSalvo.senha) {
    document.getElementById("mensagem").textContent = "Login realizado com sucesso!";
  } else {
    document.getElementById("mensagem").textContent = "Email ou senha incorretos!";
  }
});