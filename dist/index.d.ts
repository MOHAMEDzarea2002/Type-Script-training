declare let x: number;
declare let y: string;
declare let z: boolean;
declare function Add(a: number, b: number): number;
declare let arry: number[];
declare let s: string[];
declare let a: string;
declare function w(a: string): string;
declare const globs: (x: number | string, y: number | string) => number | string;
interface student {
    name: string;
    age?: number;
    courses: string[];
    display(): void;
}
declare let student1: student;
declare enum Role {
    ADMIN = 0,
    USER = 1,
    TEACHER = 2
}
declare let role: Role;
declare function greet(role: Role): void;
declare const sum: <T>(num1: T, num2: number) => void;
declare const numbers: Array<number>;
declare const ID: <T>(id: T) => T;
declare const obj: {
    [key: string]: any;
};
interface User {
    [key: string]: any;
}
declare const ojs: User;
declare let tuple: [string, number];
declare let tupleArr: [string, number][];
interface person {
    name: string;
    age: number;
    email: string;
}
interface PresonWithEmailOut extends Omit<person, "email"> {
    id: number;
}
declare const person1: PresonWithEmailOut;
interface car {
    model: string;
    color: string;
}
interface PresonWithNameOut extends Pick<person, "name"> {
}
declare const person2: PresonWithNameOut;
interface PresonWithPartialOut extends Partial<person> {
}
declare const person3: PresonWithPartialOut;
interface PresonWithRecordOut extends Required<person> {
}
declare const person4: PresonWithRecordOut;
interface PersonWithRequiredPartial extends Required<person>, Partial<car> {
}
declare const person5: PersonWithRequiredPartial;
//# sourceMappingURL=index.d.ts.map