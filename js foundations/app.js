let shoppingList = [
    "Milk",
    "Eggs",
    "Bread",
    ["Apples", "Bananas", "Oranges"],
    ["Potatoes", "Tomatoes", "Onions"]
];


//1.Write JavaScript code to fetch the first item in the grocery items list.
console.log(shoppingList[0])
//ans: Milk

//----------------------------------------------------------------------------------------------------

//2.JavaScript code to add "Carrots" to the end of the grocery items list
shoppingList.push('Carrots')
console.log(shoppingList)

//Ans:
// [
//     "Milk",
//     "Eggs",
//     "Bread",
//     [
//         "Apples",
//         "Bananas",
//         "Oranges"
//     ],
//     [
//         "Potatoes",
//         "Tomatoes",
//         "Onions"
//     ],
//     "Carrots"
// ]

//----------------------------------------------------------------------------------------------------

//3.JavaScript code to remove the last item from the grocery items list
shoppingList.pop()
console.log(shoppingList)

//before update
// [
//     "Milk",
//     "Eggs",
//     "Bread",
//     [
//         "Apples",
//         "Bananas",
//         "Oranges"
//     ],
//     [
//         "Potatoes",
//         "Tomatoes",
//         "Onions"
//     ],
//     "Carrots"
// ]

//after pop
// [
//     "Milk",
//     "Eggs",
//     "Bread",
//     [
//         "Apples",
//         "Bananas",
//         "Oranges"
//     ],
//     [
//         "Potatoes",
//         "Tomatoes",
//         "Onions"
//     ]
// ]

//----------------------------------------------------------------------------------------------------

//4. JavaScript code to remove "Tomatoes" and "Onions" from the grocery items list, and add "Cucumbers" and "Bell Peppers" in their place.
shoppingList[4].splice(1,2,"Cucumbers", "Bell Peppers")
console.log(shoppingList)

//before update
// [
//     "Milk",
//     "Eggs",
//     "Bread",
//     [
//         "Apples",
//         "Bananas",
//         "Oranges"
//     ],
//     [
//         "Potatoes",
//         "Tomatoes",
//         "Onions"
//     ]
// ]

//after update
// [
//     "Milk",
//     "Eggs",
//     "Bread",
//     [
//         "Apples",
//         "Bananas",
//         "Oranges"
//     ],
//     [
//         "Potatoes",
//         "Cucumbers",
//         "Bell Peppers"
//     ]
// ]

//----------------------------------------------------------------------------------------------------

let student = {
    name: "Amit",
    age: 20,
    grade: "A",
    address: {
        street: "123 Main St",
        city: "Anytown",
        country: "India"
    }
};

//1.Write JavaScript code to fetch the student's name
console.log(student.name)
//ans: Amit

//----------------------------------------------------------------------------------------------------

//2.JavaScript code to add a new property phone with the value "123-456-7890" to the student object
student.phone = '123-456-7890'
console.log(student)

//ans:
// {
    // name: "Amit",
    // age: 20,
    // grade: "A",
    // address: {
    //     street: "123 Main St",
    //     city: "Anytown",
    //     country: "India"
    // }
//     phone: "123-456-7890"
// }

//---------------------------------------------------------------------------------------------------

//3. JavaScript code to remove the grade property from the student object
delete student.grade
console.log(student)

//before
// {
    // name: "Amit",
    // age: 20,
    // grade: "A",
    // address: {
    //     street: "123 Main St",
    //     city: "Anytown",
    //     country: "India"
    // }
//     phone: "123-456-7890"
// }

//after
// {
    // name: "Amit",
    // age: 20,
    // address: {
    //     street: "123 Main St",
    //     city: "Anytown",
    //     country: "India"
    // }
//     phone: "123-456-7890"
// }

//-------------------------------------------------------------------------------------------------

//4.JavaScript code to modify the student's age to 21
student.age = 21
console.log(student)

// {
    // name: "Amit",
    // age: 21,
    // address: {
    //     street: "123 Main St",
    //     city: "Anytown",
    //     country: "India"
    // }
//     phone: "123-456-7890"
// }

//------------------------------------------------------------------------------------------------

//1. Write a JavaScript function that takes a number as input and returns "Positive" if the number is greater than 0, "Negative" if it's less than 0, and "Zero" if it's equal to 0

let num = 10
if(num > 0){
    console.log('Positive')
}else if (num <0){
    console.log('Negative')
} else if(num == 0){
    console.log('Zero')
}

//ans: Positive

//----------------------------------------------------------------------------------------------

//2. JavaScript program that evaluates a student's grade based on their score. The program should output "A" if the score is between 90 and 100, "B" if it's between 80 and 89, "C" if it's between 70 and 79, "D" if it's between 60 and 69, and "F" if it's below 60

let score = 54
if(score >=90 && score <=100){
    console.log('A')
} else if(score >=80 && score <=89){
     console.log('B')
}else if(score >=70 && score <=79){
     console.log('C')
}else if(score >=60 && score <=69){
     console.log('D')
} else if(score <60){
     console.log('F')
}

//ans: F

//----------------------------------------------------------------------------------------------


//3.JavaScript function that takes a string as input and returns "Truthy" if the string is not empty, "Falsy" otherwise.
str = '' ? console.log('Truthy') : console.log('Falsy')
//ans: Falsy