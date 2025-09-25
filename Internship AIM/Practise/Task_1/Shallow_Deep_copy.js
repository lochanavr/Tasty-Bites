let employee = {
    id: 1,
    name: "Lochana",
    Designation: "Backend Intern",
    location: "Blore" 
}

console.log("Employee => ", employee);
let employee2 = employee;
console.log("New Employee =>", employee2);
employee2.id = 2;
employee2.name = "Alice";
employee2.Designation = "Developer";
employee2.location = "Pune";
console.log(employee2);

