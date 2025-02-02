button = document.querySelector("#put-items button")
texto = document.querySelector("#put-items input")
ul = document.querySelector("ul")

frame = document.querySelectorAll("#items img")

remove = document.querySelector("#remove")
removeImg = document.querySelector("#remove a")

callFrame()

button.addEventListener("click", () => {
  const linha = document.createElement("li")
  const div = document.createElement("div")
  div.classList.add("checkbox-image")
  const p = document.createElement("p")
  p.innerText = texto.value
  const input = document.createElement("input")
  input.setAttribute("type", "checkbox")
  const img = document.createElement("img")
  img.setAttribute("src", "./assets/icons/Frame-3.svg")

  linha.append(div, input, p, img)
  ul.append(linha)
  frame = document.querySelectorAll("#items img")

  texto.value = ""
  callFrame()
})

function callFrame() {
  frame.forEach((lixeira) => {
    lixeira.addEventListener("click", () => {
      const liToRemove = lixeira.closest("li")
      remove.classList.remove("hidden")

      // Remove o <li> da lista
      if (liToRemove) {
        liToRemove.remove()
      }
    })
  })
}

removeImg.addEventListener("click", () => {
  remove.classList.add("hidden")
})
