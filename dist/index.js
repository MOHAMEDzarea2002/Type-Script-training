"use strict";
let x = 20;
let y = "hello";
let z = true;
console.log(x, y, z);
function Add(a, b) {
    return a + b;
}
console.log(Add(50, 20));
let arry = [50, 20, 30, 40, 50];
console.log(arry[0]);
let s = [];
s.push("Zain");
s.push("Ali");
s.push("Ahmed");
s.push("Saad");
s.push("Kamran");
console.log(s);
let a = "Ahmed";
function w(a) {
    return a;
}
w(a);
const globs = (x, y) => {
    if (typeof x == "number" && typeof y == "number") {
        return x + y;
    }
    else {
        return y;
    }
};
console.log(globs(10, 20));
let student1 = {
    name: "Zain",
    age: 0,
    courses: ["Math", "Science", "History"],
    display() {
        console.log(this.name, this.age, this.courses);
    }
};
student1.display();
// enums value constants
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["USER"] = 1] = "USER";
    Role[Role["TEACHER"] = 2] = "TEACHER";
})(Role || (Role = {}));
let role = Role.USER;
function greet(role) {
    if (role == Role.ADMIN) {
        console.log("Hello Admin");
    }
    else if (role == Role.USER) {
        console.log("Hello User");
    }
    else {
        console.log("Hello Teacher");
    }
}
greet(role);
// generic in function
const sum = (num1, num2) => {
    // return num1 + num2
};
console.log(sum(5, 10));
const numbers = [1, 2, 3];
console.log(numbers);
const ID = (id) => {
    return id;
};
console.log(ID(10));
// generics in object 
const obj = {
    name: "Zain",
    age: 20,
    courses: ["Math", "Science", "History"],
    display() {
        console.log(this.name, this.age, this.courses);
    }
};
obj.birthDate = 2004;
obj.display();
console.log(obj.birthDate);
//# sourceMappingURL=index.js.map