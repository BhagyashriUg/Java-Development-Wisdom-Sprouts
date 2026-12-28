
// 1. Print Square Pattern
// Write a function printSquare(n) to print a square of n x n asterisks.

function printSquare(n) {
    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= n; j++) {
            line += "* "
        }

        console.log(line)
    }
}

printSquare(5)
console.log("----------------------------")


// 2. Print Right-Angled Triangle
// Write a function printTriangle(n) to print a triangle of height n.

function printTriangle(n) {
    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= i; j++) {
            line += "* "
        }

        console.log(line)
    }
}

printTriangle(5)
console.log("----------------------------")


// 3. Print Inverted Triangle
// Write a function printInvertedTriangle(n) to print an inverted triangle.

function printInvertedTriangle(n) {
    for(let i = n; i >= 1; i--) {
        let line = ""

        for(let j = 1; j <= i; j++) {
            line += "* "
        }

        console.log(line)
    }
}

printInvertedTriangle(5)
console.log("----------------------------")


// 4. Print Right-Aligned Triangle
// Write a function printRightTriangle(n) to print a right-aligned triangle.

function printRightTriangle(n) {
    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= n-i; j++) {
            line += "  "
        }

        for(let k = 1; k <= i; k++) {
            line += "* "
        }

        console.log(line)
    }
}

printRightTriangle(5)
console.log("----------------------------")


// 5. Print Pyramid Pattern
// Write a function printPyramid(n) to print a pyramid.

function printPyramid(n) {
    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= n-i; j++) {
            line += " "
        }

        for(let k = 1; k <= i; k++) {
            line += "* "
        }

        console.log(line)
    }
}

printPyramid(5)
console.log("----------------------------")


// 6. Print Inverted Pyramid
// Write a function printInvertedPyramid(n) to print an inverted pyramid.

function printInvertedPyramid(n) {
    for(let i = n; i >= 1; i--) {
        let line = ""

        for(let j = 1; j <= n-i; j++) {
            line += " "
        }

        for(let k = 1; k <= i; k++) {
            line += "* "
        }

        console.log(line)
    }
}

printInvertedPyramid(5)
console.log("----------------------------")


// 7. Print Diamond Pattern
// Write a function printDiamond(n) to print a diamond.

function printDiamond(n) {

    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= n-i; j++) {
            line += " "
        }

        for(let k = 1; k <= i; k++) {
            line += "* "
        }

        console.log(line)
    }

    for(let i = n-1; i >= 1; i--) {
        let line = ""

        for(let j = 1; j <= n-i; j++) {
            line += " "
        }

        for(let k = 1; k <= i; k++) {
            line += "* "
        }

        console.log(line)
    }
}

printDiamond(5)
console.log("----------------------------")


// 8. Print Hollow Square
// Write a function printHollowSquare(n) to print a hollow square.

function printHollowSquare(n) {
    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= n; j++) {

            if(i == 1 || i == n || j == 1 || j == n) {
                line += "* "
            }
            else {
                line += "  "
            }
        }

        console.log(line)
    }
}

printHollowSquare(5)
console.log("----------------------------")


// 9. Print Hollow Triangle
// Write a function printHollowTriangle(n) to print a hollow triangle.

function printHollowTriangle(n) {
    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= i; j++) {

            if(j == 1 || j == i || i == n) {
                line += "* "
            }
            else {
                line += "  "
            }
        }

        console.log(line)
    }
}

printHollowTriangle(5)
console.log("----------------------------")


// 10. Print X Pattern
// Write a function printX(n) to print an X using asterisks.

function printX(n) {
    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= n; j++) {

            if(i == j || i + j == n + 1) {
                line += "* "
            }
            else {
                line += "  "
            }
        }

        console.log(line)
    }
}

printX(5)
console.log("----------------------------")


// 11. Print Plus Pattern
// Write a function printPlus(n) to print a plus pattern.

function printPlus(n) {
    let mid = Math.ceil(n / 2)

    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= n; j++) {

            if(i == mid || j == mid) {
                line += "* "
            }
            else {
                line += "  "
            }
        }

        console.log(line)
    }
}

printPlus(5)
console.log("----------------------------")


// 12. Print Butterfly Pattern
// Write a function printButterfly(n) to print a butterfly pattern.

function printButterfly(n) {

    for(let i = 1; i <= n; i++) {
        let line = ""

        for(let j = 1; j <= i; j++) {
            line += "* "
        }

        for(let k = 1; k <= 2*(n-i); k++) {
            line += "  "
        }

        for(let j = 1; j <= i; j++) {
            line += "* "
        }

        console.log(line)
    }

    for(let i = n; i >= 1; i--) {
        let line = ""

        for(let j = 1; j <= i; j++) {
            line += "* "
        }

        for(let k = 1; k <= 2*(n-i); k++) {
            line += "  "
        }

        for(let j = 1; j <= i; j++) {
            line += "* "
        }

        console.log(line)
    }
}

printButterfly(5)
console.log("----------------------------")
