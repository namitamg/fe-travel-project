// Print the square of every number using a for loop
let numbers = [2, 4, 6, 8, 10, 12];

for(let i=0; i<numbers.length; i++){
     console.log(numbers[i]*numbers[i]);
}

// -------------------------------------------------------------------------------------

// Create an arrow function calculateDiscount(price) that returns the price after a 15% discount. Test it with all prices
let prices = [500, 1200, 999, 2500, 750];

let calculateDiscount = (price) => {
    let discount = 15/100;
    let finalPrice = price- discount*price
    return finalPrice
}
prices.forEach(price => {
    console.log(calculateDiscount(price));
});

//o/p : 425, 1020, 849.15, 2125, 637.5

// -------------------------------------------------------------------------------------

// Using forEach(), print the names of users whose age is 18 or above.
let userss = [
  { name: "Aman", age: 16 },
  { name: "Priya", age: 22 },
  { name: "Rahul", age: 18 },
  { name: "Neha", age: 14 },
  { name: "Karan", age: 27 }
];

userss.forEach(function(user){
    if(user.age>=18){
        console.log(user.name);
    }
})

//o/p : Priya, Rahul, Karan

// -------------------------------------------------------------------------------------

// Create a function calculateNetSalary(name, salary) that deducts 10% TDS and 5% PF, then returns the final in-hand salary. Call the function for every employee.
let employees = [
  { name: "Aman", salary: 50000 },
  { name: "Priya", salary: 75000 },
  { name: "Rahul", salary: 62000 },
  { name: "Neha", salary: 48000 },
  { name: "Karan", salary: 90000 }
];

let calculateNetSalary = (name, salary) => {
    let tds = salary * 0.1;
    let pf = salary * 0.05;
    let totalDeductions = tds + pf;
    let inhand = salary - totalDeductions;
    return inhand;
}
let inhandSalary = calculateNetSalary("Aman",50000)
console.log(inhandSalary);  //o/p : 42500

inhandSalary = calculateNetSalary("Priya",75000)
console.log(inhandSalary) //o/p : 63750

inhandSalary = calculateNetSalary("Rahul",62000)
console.log(inhandSalary) //o/p : 52700

inhandSalary = calculateNetSalary("Neha",48000)
console.log(inhandSalary) //o/p : 40800

inhandSalary = calculateNetSalary("Karan",90000)
console.log(inhandSalary) //o/p : 76500


// -------------------------------------------------------------------------------------

// Using the users array, print

let users = [
  { name: "Aman", age: 16 },
  { name: "Priya", age: 22 },
  { name: "Rahul", age: 18 },
  { name: "Neha", age: 14 },
  { name: "Karan", age: 27 },
  { name: "Simran", age: 31 },
  { name: "Vikram", age: 45 },
  { name: "Riya", age: 19 }
]

//Total users
console.log("Total users",users.length)

//Number of adults (18+)
for(let i=0; i<users.length; i++){
    if(users[i].age > 18) {
        console.log(users[i].name)
    }
}

//Number of minors (<18)
console.log('minors')
for(let i=0; i<users.length; i++){
    if(users[i].age < 18) {
        console.log(users[i].name)
    }
}

//Name of the oldest user

//console.log("Oldest")
let oldest = users[0]
for(let i=0; i<users.length; i++){
    
    if(users[i].age >= oldest.age) {
        oldest = users[i]
        
    }
} 
console.log( 'Oldest',oldest.name)



// -------------------------------------------------------------------------------------


// Average age of all users
let totalAge = 0;
for(let i=0; i<users.length; i++){
     totalAge = totalAge + users[i].age
    
}
let averageAge = totalAge/ users.length
        console.log("Average Age",averageAge)
    
