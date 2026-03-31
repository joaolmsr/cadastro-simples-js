const formulario = document.querySelector("#formulario")
const nome = document.querySelector("#nome")
const telefone = document.querySelector("#telefone")
const email = document.querySelector("#email")

const lista_de_alunos = []

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault()
  const novo_aluno = {
    nome: nome.value,
    telefone: telefone.value,
    email: email.value
  }
  lista_de_alunos.push(novo_aluno)
  localStorage.setItem("alunos", JSON.stringify(lista_de_alunos))
  formulario.reset()
  nome.focus()
})

const exibir = document.querySelector("#exibir")
const resultados = document.querySelector("#resultados")

exibir.addEventListener("click", () => {
    resultados.innerHTML = ""
    const lista_do_LS = JSON.parse(localStorage.getItem("alunos")) || []
    lista_do_LS.forEach((element) => {
        const novo_card = document.createElement("div")
        const novo_nome = document.createElement("h2")
        novo_nome.textContent = `Nome: ${element.nome}`
        const novo_telefone = document.createElement("p")
        novo_telefone.textContent = `Telefone: ${element.telefone}`
        const novo_email = document.createElement("p")
        novo_email.textContent = `Email: ${element.email}`
        novo_card.append(novo_nome, novo_telefone, novo_email)
        resultados.append(novo_card)
  })
})