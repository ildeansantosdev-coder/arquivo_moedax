const form = document.getElementById("formulario-p")

form.addEventListener("submit", async function(e){

e.preventDefault()

const valor = document.getElementById("valor").value

const de = document.getElementById("selec-de").value

const para = document.getElementById("selec-para").value

const resultado = document.getElementById("resultado")

if(valor === ""){

resultado.value="Digite um valor"

return

}

try{

const resposta = await fetch(`https://open.er-api.com/v6/latest/${de}`)

const dados = await resposta.json()

const taxa = dados.rates[para]

const convertido = valor * taxa

resultado.value = convertido.toFixed(2)

}

catch{

resultado.value="Erro na conversão"

}

})