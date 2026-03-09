import  {getChildren}  from "./database.js"

const children = getChildren()

export const Kids = () => {
    let html = "<ol>"

    for (const kid of children) {
        html += `<li data-type="child" data-id="${kid.id}">${kid.name}</li>`}

    html += "</ol>"
    return html
}
document.addEventListener("click", (event) => {
const clicked = event.target

if (clicked.dataset.type === "child") {
    const kidId = Number(clicked.dataset.id)
for (const kid of children) {
      if (kid.id === kidId) {
        window.alert(`${kid.name}'s wish is ${kid.wish}`)
        return
      }
    }
  }
})
