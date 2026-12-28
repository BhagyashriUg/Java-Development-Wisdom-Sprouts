
// Employee Details

employees = ["Rahul", "Priya", "Amit", "Sneha", "Rohit"]

salary = [25000, 35000, 18000, 45000, 30000]


// 1. typeof, length and accessing elements

console.log(typeof(employees))

console.log(employees[0])

console.log(employees.length)

console.log(employees[employees.length-1])


// 2. push() - Add employee at last

employees.push("Pooja")
salary.push(28000)

console.log(employees)


// 3. unshift() - Add employee at beginning

employees.unshift("Virat")
salary.unshift(50000)

console.log(employees)


// 4. splice() - Add and remove employees

employees.splice(2, 0, "Karan")
salary.splice(2, 0, 22000)

console.log(employees)

employees.splice(3, 1)

salary.splice(3, 1)

console.log(employees)


// 5. pop() - Remove last employee

employees.pop()
salary.pop()

console.log(employees)


// 6. shift() - Remove first employee

employees.shift()
salary.shift()

console.log(employees)


// 7. slice() - Get selected employees

subEmployees = employees.slice(0, 3)

console.log(subEmployees)


// 8. for loop - Display employee details

for(let i = 0; i < employees.length; i++) {
    console.log(employees[i])
    console.log(salary[i])
}


// 9. for of - Access employee values

for(let emp of employees) {
    console.log(emp)
}


// 10. for in - Access employee indexes

for(let index in employees) {
    console.log(index)
    console.log(employees[index])
}


// 11. indexOf() - Find employee position

indexRahul = employees.indexOf("Rahul")

console.log(indexRahul)


// 12. includes() - Check employee exists

isPriya = employees.includes("Priya")

console.log(isPriya)


// 13. sort() - Sort employee names

console.log(employees.sort())


// 14. Find greatest salary

num = [25000, 35000, 18000, 45000, 30000]

greatestSalary = num.sort((a,b) => a-b)[num.length-1]

console.log(greatestSalary)


// 15. Addition of all salaries

sum = 0

for(let i = 0; i < num.length; i++) {
    sum += num[i]
}

console.log(sum)


// 16. Subtract 5000 from salary
// If the remaining salary is less than 5000, make it ZERO

sum1 = 0

for(let i = 0; i < num.length; i++) {

    if(num[i] - 5000 >= 5000) {
        sum1 += (num[i] - 5000)
    }
}

console.log(sum1)


// 17. Create new array of even salaries

evenArray = []

for(let i = 0; i < num.length; i++) {

    if(num[i] % 2 == 0) {
        evenArray.push(num[i])
    }
}

console.log(evenArray)


// 18. Create new array of odd salaries

oddArray = []

for(let i = 0; i < num.length; i++) {

    if(num[i] % 2 != 0) {
        oddArray.push(num[i])
    }
}

console.log(oddArray)


// 19. Check whether all salaries are even

allEven = true

for(let i = 0; i < num.length; i++) {

    if(num[i] % 2 != 0) {
        allEven = false
        break
    }
}

console.log(allEven)


// 20. concat() - Combine two employee arrays

newEmployees = ["Neha", "Sahil"]

allEmployees = employees.concat(newEmployees)

console.log(allEmployees)


// 21. forEach() - Display employee names and salaries

employees.forEach((v, i) => {

    console.log(v, salary[i])

})


// 22. map() - Increase every salary by 2000

updatedSalary = salary.map((v) => {

    return v + 2000

})

console.log(updatedSalary)


// 23. filter() - Find employees earning above 25000

highSalary = salary.filter((v) => {

    return v > 25000

})

console.log(highSalary)


// 24. find() - Find first employee earning above 30000

findSalary = salary.find((v) => {

    return v > 30000

})

console.log(findSalary)


// 25. findIndex() - Find index of salary 45000

findSalaryIndex = salary.findIndex((v) => {

    return v == 45000

})

console.log(findSalaryIndex)


// 26. some() - Check if any employee earns above 40000

isSomeSalary = salary.some((v) => {

    return v > 40000

})

console.log(isSomeSalary)


// 27. every() - Check if all employees earn above 10000

isEverySalary = salary.every((v) => {

    return v > 10000

})

console.log(isEverySalary)


// 28. reduce() - Calculate total salary

totalSalary = salary.reduce((sum, v) => {

    return sum + v

}, 0)

console.log(totalSalary)


// 29. Calculate average salary using reduce()

averageSalary = salary.reduce((sum, v) => {

    return sum + v

}, 0) / salary.length

console.log(averageSalary)
