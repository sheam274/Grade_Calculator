//Element
const input = document.getElementById("mark")
const btn = document.getElementById("btn")
const out = document.getElementById("out")

//grade calculation
function getGrade(m) {
    if (m >= 90) {
        return "A+"
    } else if (m >= 80) {
        return "A"
    } else if (m >= 70) {
        return "B"
    } else if (m >= 60) {
        return "C"
    } else if (m >= 50) {
        return "D"
    } else {
        return "F"
    }
}

//Event Listener
btn.addEventListener("click", () => {
    const mark = parseFloat(input.value)
    if (isNaN(mark) || mark < 0 || mark > 100) {
        out.textContent = "Please enter a valid mark between 0 and 100."
    } else {
        const grade = getGrade(mark)
        out.textContent = `Your grade is: ${grade}`
    }
})      
