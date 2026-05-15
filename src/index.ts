let x: number = 20;
let y: string = "hello";
let z: boolean = true;

console.log(x, y, z);

function Add(a: number, b: number): number {
    return a + b;
}

console.log(Add(50, 20));
let arry: number[] = [50, 20, 30, 40, 50];

console.log(arry[0]);

let s: string[] = [];
s.push("Zain");
s.push("Ali");
s.push("Ahmed");
s.push("Saad");
s.push("Kamran");

console.log(s);
let a: string = "Ahmed"
function w(a: string): string {
    return a
}
w(a)

const globs: (x: number | string, y: number | string) => number | string = (x, y) => {
    if (typeof x == "number" && typeof y == "number") {
        return x + y
    } else {
        return y
    }
}
console.log(globs(10, 20))

// interface
interface student {
    name: string;
    age?: number;
    courses: string[];
    display(): void;
}

let student1: student = {
    name: "Zain",
    age:0,
    courses: ["Math", "Science", "History"],
    display(): void {
        console.log(this.name, this.age, this.courses);
    }
}

student1.display();

 
// enums value constants
enum Role {
    ADMIN,
    USER,
    TEACHER
}

let role:Role = Role.USER 
function greet(role:Role):void{
    if (role == Role.ADMIN) {
        console.log("Hello Admin");
    } else if (role == Role.USER) {
        console.log("Hello User");
    } else {
        console.log("Hello Teacher");
    }
}

greet(role);


// generic in function

const sum = <T> (num1:T , num2:number)=>{
    // return num1 + num2
}
console.log(sum<number>(5, 10))

const numbers: Array<number> = [1, 2, 3]
console.log(numbers)

const ID = <T>(id: T) => {
    return id
}
console.log(ID<number>(10))

// generics in object 
const obj:{[key: string]: any} = {
    name: "Zain",
    age: 20,
    courses: ["Math", "Science", "History"],
    display(): void {
        console.log(this.name, this.age, this.courses);
    }
}
obj.birthDate = 2004;
obj.display();
console.log(obj.birthDate);

