const form = document.getElementById("formCadastro")

form.addEventListener("submit", function(event){

event.preventDefault()

const nome = document.getElementById("nome")
const email = document.getElementById("email")
const senha = document.getElementById("senha")
const mensagem = document.getElementById("mensagem")

if(nome.value === "" || email.value === "" || senha.value === ""){

mensagem.innerHTML = "⚠️ Preencha todos os campos."
mensagem.className = "erro"

}else{

mensagem.innerHTML = "✅ Cadastro realizado com sucesso!"
mensagem.className = "sucesso"

nome.value = ""
email.value = ""
senha.value = ""

}

})