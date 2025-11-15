// Criando variáveis/constantes.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.querySelector("#currency")
const regex = /\D+/g
const footer = document.querySelector("footer")
const description = document.getElementById("description")
const result = document.querySelector("h1")

// Cotas das moedas.
let DOLAR = 5.30.toFixed(2)
let EURO = 6.16
let LIBRA = 6.97

// Manipulando o input para permitir somente números.
amount.addEventListener("input", function() {
    // Ao digitar caracteres, ele vai substituir por ""(nada) permitindo assim, somente números.
    amount.value = amount.value.replace(regex, "")
})

// Capturando o evento de submit do formulário.
form.addEventListener("submit", (event) => {
    // Desativa o comportamento padrão.
    event.preventDefault()

    // Avaliar a moeda selecionada.
    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, DOLAR, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EURO, "€")
            break
        case "GBP":
            convertCurrency(amount.value, LIBRA, "£")
            break
    }
})

// Função para converter a moeda.
function convertCurrency(amount, price, symbol) {
    try {
        // Atualiza o texto da descrição.
        description.innerHTML = `${symbol} 1 = <strong>${formatCurrencyBRL(price)}</strong`

        // Calcula o total.
        let total = String(amount * price).replace(".", ",")
        // Exibir o resultado total.
        result.textContent = `${total} Reais`

        // Exibe a classe que exibe o footer com o resultado.
        footer.classList.add("show-result")

    } catch (error) {
        console.log(error)
        // Remove a classe footer caso tenha erros.
        footer.classList.remove("show-result")
        alert("Não foi possível converter. Tente novamente mais tarde.")
    }
}

// Formata a moeda em Real Brasileiro.
function formatCurrencyBRL(value) {
    // Converte para número para utilizar o toLocaleString para formatar no padrão BRL (R$ 00,00).
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}