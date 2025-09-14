let customers = [
    { name: "Alice", email: "alice228@gmail.com", purchases:["PS5", "Xbox"]},
    { name: "Bob", email: "bobik@gmail.com", purchases: ["PC", "Nintendo"]},
    { name: "Charlie", email: "charliecharls@gmail.com", purchases: ["PS5", "Nintendo", "PC"]},
]


customers.forEach(obj => console.log(`${obj.name}\t|\t${obj.email}\t|\t${obj.purchases}`))

customers.push({name: "David", email: "daviddiv@gmail.com", purchases: ["PS5"]});

console.log ();

customers.forEach(obj => console.log(`${obj.name}\t|\t${obj.email}\t|\t${obj.purchases}`))

customers.shift (); //Removed first one 
console.log ();
customers.forEach(obj => console.log(`${obj.name}\t|\t${obj.email}\t|\t${obj.purchases}`))

//update email for bob
customers[1].email = "BOBBOBBOB@gmail.com";
console.log ();
customers.forEach(obj => console.log(`${obj.name}\t|\t${obj.email}\t|\t${obj.purchases}`))