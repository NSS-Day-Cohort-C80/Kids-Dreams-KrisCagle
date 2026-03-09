import { getChildren, getCelebrities } from "./database.js"
const kids = getChildren()
const celebrities = getCelebrities()

const findCelebrityMatch = (kidObject, celebritiesArray) => {
  for (const celeb of celebritiesArray) {
    if (celeb.id === Number(kidObject.celebrityId)) {
      return celeb
    }
  }
}

export const Pairings = () => {
  let pairingsHTML = "<ul>"

  for (const kid of kids) {
    for (const celeb of celebrities) {
      if (celeb.id === Number(kid.celebrityId)) {
        pairingsHTML += `
          <li>
            ${kid.name} will be making memories with ${celeb.name}, a ${celeb.sport} star, by ${kid.wish}
          </li>
        `
      }
    }
  }

  pairingsHTML += "</ul>"
  return pairingsHTML
}