import { getCelebrities } from "./database.js"

const celebrities = getCelebrities()

export const Celebrities = () => {
    let html = "<ol>"

    for (const celebrity of celebrities) {
        html += `<li 
                    data-id="${celebrity.id}" 
                    data-type="celebrity"
                    data-sport="${celebrity.sport}"
                    id="star--${celebrity.id}">
                    ${celebrity.name}
                </li>`
    }

    html += "</ol>"
    return html
}
document.addEventListener("click", (event) => {
  const clicked = event.target

  if (clicked.dataset.type === "celebrity") {
    const celebId = Number(clicked.dataset.id)

    for (const celeb of celebrities) {
      if (celeb.id === celebId) {
        window.alert(`${celeb.name} is a ${celeb.sport} star`)
        return
      }
    }
  }
})