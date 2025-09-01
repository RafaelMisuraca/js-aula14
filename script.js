const input_cep = document.getElementById("input_cep")
const input_rua = document.getElementById("input_rua")
const input_cidade = document.getElementById("input_cidade")
const input_num = document.getElementById("input_num")
const resumo_cadastro = document.getElementById("resumo_cadastro")
const btn_enviar = document.getElementById("btn_enviar")
const msg_error = document.getElementById("msg_error")

btn_enviar.addEventListener("click", e =>{


})

input_cep.addEventListener("change", e => {
    const cep = input_cep.value
    const url = `https://viacep.com.br/ws/${cep}/json/`
    input_rua.value = ""
    input_cidade.value = ""
    msg_error.innerHTML = ""
    
    fetch(url)
    .then(res => res.json())
    .then(dado => {
        input_rua.value = ""
        input_cidade.value = ""
        
        if (input_rua.value == "" || input_cidade.value == "") {
        input_rua.value = dado.logradouro
        input_cidade.value = dado.localidade
    } else {
        input_rua.value = ""
        input_cidade.value = ""
    }

    }).catch(error => {
        msg_error.innerHTML = "<strong>Cep Inválido.</strong>"
        console.error("Erro ao buscar", error)
    })
})



