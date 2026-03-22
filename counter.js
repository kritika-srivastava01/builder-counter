let saveEL = document.getElementById("saveEL")
let countEl = document.getElementById("count-el")

let count = 0

console.log("saveEL")

function increment() {

    count = count + 1

    countEl.textContent = count
}
function save() {
    let countStr = count + " - "
    saveEL.textContent += countStr
    console.log(count)
    countEl.textContent = 0
    count = 0
}
save()