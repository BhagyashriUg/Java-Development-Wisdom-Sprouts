
const inputParaElmt = document.getElementById("inputPara");
const resultElmt = document.getElementById("result");

// 1. Convert string into Upper Case
function toCapitalize() {

    const str = inputParaElmt.value;

    resultElmt.textContent = str.toUpperCase();
}


// 2. Convert string into Small Case
function toSmallCase() {

    const str = inputParaElmt.value;

    resultElmt.textContent = str.toLowerCase();
}


// 3. Convert string into Title Case
function toTitleCase() {

    const str = inputParaElmt.value;

    let words = str.split(" ");

    for (let i = 0; i < words.length; i++) {

        words[i] = words[i].charAt(0).toUpperCase() +
                   words[i].slice(1).toLowerCase();
    }

    resultElmt.textContent = words.join(" ");
}


// 4. Count spaces in a string
function countSpaces() {

    const str = inputParaElmt.value;

    let spacesInStr = 0;

    const len = str.length;

    for (let i = 0; i < len; i++) {

        if (str.charAt(i) == " ") {

            spacesInStr++;
        }
    }

    resultElmt.textContent = spacesInStr;
}


// 5. Replace spaces with hyphen
function replaceSpaceWithHyphen() {

    const str = inputParaElmt.value;

    let newStrArray = str.split(" ");

    let newStr = newStrArray.join("-");

    resultElmt.textContent = newStr;
}


// 6. Count number of lines
function countLines() {

    const str = inputParaElmt.value;

    let countOfLines = 0;

    const len = str.length;

    for (let i = 0; i < len; i++) {

        if (str.charAt(i) == "\n") {

            countOfLines++;
        }
    }

    resultElmt.textContent = countOfLines + 1;
}


// 7. Count vowels
function countVowels() {

    const str = inputParaElmt.value;

    let vowelCount = 0;

    const vowels = "aeiouAEIOU";

    const len = str.length;

    for (let i = 0; i < len; i++) {

        if (vowels.includes(str.charAt(i))) {

            vowelCount++;
        }
    }

    resultElmt.textContent = vowelCount;
}


// 8. Count consonants
function countConsonents() {

    const str = inputParaElmt.value;

    const consonents = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ";

    let consonentsCount = 0;

    const len = str.length;

    for (let i = 0; i < len; i++) {

        if (consonents.includes(str.charAt(i))) {

            consonentsCount++;
        }
    }

    resultElmt.textContent = consonentsCount;
}


// 9. Reverse the complete string
function reverseTheString() {

    const str = inputParaElmt.value;

    let revStr = "";

    const len = str.length;

    for (let i = len - 1; i >= 0; i--) {

        revStr += str.charAt(i);
    }

    resultElmt.textContent = revStr;
}


// 10. Check whether string is palindrome
function checkPalindrom() {

    const str = inputParaElmt.value;

    let revStr = "";

    const len = str.length;

    for (let i = len - 1; i >= 0; i--) {

        revStr += str.charAt(i);
    }

    if (str == revStr) {

        resultElmt.textContent = "It is Palindrome";

    } else {

        resultElmt.textContent = "It is Not Palindrome";
    }
}


// 11. Sort the words in a string
function sortTheString() {

    const str = inputParaElmt.value;

    let sortedStr = "";

    sortedStr = str.split(" ").sort().join(" ");

    resultElmt.textContent = sortedStr;
}


// 12. Reverse sentence but keep words same
function ReverseStrNotWord() {

    const str = inputParaElmt.value;

    let revNoWord = str.split(" ").reverse().join(" ");

    resultElmt.textContent = revNoWord;
}
