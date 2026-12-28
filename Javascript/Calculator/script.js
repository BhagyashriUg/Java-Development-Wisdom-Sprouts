
const num1 = document.getElementById("num1")
const num2 = document.getElementById("num2")
const result = document.getElementById("result")

const calculator = {

    n1: 0,
    n2: 0,

    getNumbers: function() {
        this.n1 = Number(num1.value)
        this.n2 = Number(num2.value)
    },

    addition: function() {
        return this.n1 + this.n2
    },

    subtraction: function() {
        return this.n1 - this.n2
    },

    multiplication: function() {
        return this.n1 * this.n2
    },

    division: function() {
        if(this.n2 === 0) {
            return "Cannot divide by zero"
        }
        return this.n1 / this.n2
    }
}


// Addition
document.getElementById("add").addEventListener("click", () => {

    calculator.getNumbers()
    result.textContent = calculator.addition()

})


// Subtraction
document.getElementById("sub").addEventListener("click", () => {

    calculator.getNumbers()
    result.textContent = calculator.subtraction()

})


// Multiplication
document.getElementById("mul").addEventListener("click", () => {

    calculator.getNumbers()
    result.textContent = calculator.multiplication()

})


// Division
document.getElementById("div").addEventListener("click", () => {

    calculator.getNumbers()
    result.textContent = calculator.division()

})


// Clear
document.getElementById("clear").addEventListener("click", () => {

    num1.value = ""
    num2.value = ""
    result.textContent = "0"

})
