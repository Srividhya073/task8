//Task 1: Employee Salary Management

let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 50000 },
    { id: 3, name: "John", salary: 75000 }
];

let highSalary = employees.filter(emp => emp.salary > 40000);
console.log(highSalary);

let firstEmployee = employees.find(emp => emp.salary > 60000);
console.log(firstEmployee);

let totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
console.log(totalSalary);

let names = employees.map(emp => emp.name);
console.log(names);

//Task 2: College Admission Form

function admission(name, age, percentage) {

    if (age >= 18 && percentage >= 60) {
        return name + " Admission Approved";
    } else {
        return name + " Admission Rejected";
    }

}

console.log(admission("Rahul", 20, 75));

//Task 3: E-Commerce Cart

let cart = [
    { product: "Shoes", price: 2000, qty: 2 },
    { product: "Watch", price: 1500, qty: 1 },
    { product: "Bag", price: 1000, qty: 3 }
];

let totalBill = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

console.log(totalBill);

let expensive = cart.reduce((max, item) =>
    item.price > max.price ? item : max
);

console.log(expensive);

cart.forEach(item => console.log(item.product));

//Task 4: Traffic Fine System

let signal = "red";

switch(signal){

    case "red":
        console.log("Stop");
        console.log("Fine: ₹1000");
        break;

    case "yellow":
        console.log("Ready");
        console.log("Fine: ₹500");
        break;

    case "green":
        console.log("Go");
        console.log("No Fine");
        break;

    default:
        console.log("Invalid Signal");
}

//Task 5: Student Result Processing

let students = [
    {name:"A",mark:95},
    {name:"B",mark:45},
    {name:"C",mark:80},
    {name:"D",mark:30}
];

let pass = students.filter(student => student.mark >= 35);
console.log(pass);

let fail = students.filter(student => student.mark < 35);
console.log(fail);

let grades = students.map(student => {

    if(student.mark>=90){
        return student.name+" Grade A";
    }
    else if(student.mark>=75){
        return student.name+" Grade B";
    }
    else if(student.mark>=35){
        return student.name+" Grade C";
    }
    else{
        return student.name+" Fail";
    }

});

console.log(grades);

//Task 6: Online Food Delivery

function placeOrder(customerName,...items){

    console.log(customerName);

    console.log(items);

    console.log(items.length);

}

placeOrder("Sri","Pizza","Burger","Juice");

//Task 7: Bank Account System

let balance = 5000;

function deposit(amount){
    balance += amount;
    return balance;
}

function withdraw(amount){
    balance -= amount;
    return balance;
}

function checkBalance(){
    return balance;
}

console.log(deposit(2000));

console.log(withdraw(1000));

console.log(checkBalance());

//Task 8: Movie Ticket Booking

let bookedSeats=[];

bookedSeats.push(5);
bookedSeats.push(8);
bookedSeats.push(10);

let seat=8;

if(bookedSeats.includes(seat)){
    console.log("Seat Already Booked");
}
else{
    console.log("Seat Available");
}

console.log(bookedSeats);

//Task 9: User Login Validation

let username="Sri";

let password="password123";

let email="sri@gmail.com";

if(!username.includes(" ")){
    console.log("Valid Username");
}
else{
    console.log("Invalid Username");
}

if(password.length>=8){
    console.log("Valid Password");
}
else{
    console.log("Invalid Password");
}

if(email.includes("@")){
    console.log("Valid Email");
}
else{
    console.log("Invalid Email");
}

//Task 10: Product API Dashboard

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    data.forEach(product=>{
        console.log(product.title);
    });

    let costly=data.filter(product=>product.price>1000);

    console.log(costly);

    console.log("Total Products:",data.length);

});

//Task 11: Birthday Day Finder

let dob = new Date("2001-09-04");

let days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

console.log(dob.getDate());

console.log(dob.getMonth()+1);

console.log(dob.getFullYear());

console.log(days[dob.getDay()]);

//Task 12: Netflix Subscription System

let plan="Premium";

let benefit=
plan=="Mobile" ? "Mobile Only":
plan=="Basic" ? "HD":
plan=="Standard" ? "Full HD":
"Ultra HD + 4 Screens";

console.log(plan);

console.log(benefit);

//Task 13: Hospital Patient Management

let patients=[
    {id:1,name:"Rahul",status:"Critical"},
    {id:2,name:"John",status:"Normal"},
    {id:3,name:"David",status:"Critical"}
];

let critical=patients.filter(patient=>patient.status=="Critical");

console.log(critical);

let patient=patients.find(patient=>patient.id==2);

console.log(patient);

console.log(patients.length);

//Task 14: Inventory Management System

let inventory1=[
    {name:"Laptop",price:50000}
];

let inventory2=[
    {name:"Mouse",price:1000}
];

let allProducts=[...inventory1,...inventory2];

console.log(allProducts);

let {name,price}=inventory1[0];

console.log(name);

console.log(price);

let newInventory=[...allProducts,{name:"Keyboard",price:2000}];

console.log(newInventory);

//Task 15: WhatsApp Group Management

let members=["Rahul","John","David"];

members.push("Kavin");

members.pop();

members.shift();

members.unshift("Raju");

members.splice(1,0,"Arun");

console.log(members);