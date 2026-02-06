// Object , Array, Tuple, Enum
// const person: {
//   name: string;
//   lastname: string;
//   age: number;
//   xyz: {
//     address: string;
//   };
// } = {
//   name: "John",
//   lastname: "Doe",
//   age: 30,
//   xyz: {
//     address: "Banepa",
//   },
// };
// !Array
// const person: {
//   name: string;
//   lastname: string;
//   age: number;
//   skills: string[];
// } = {
//   name: "John",
//   lastname: "Doe",
//   age: 30,
//   skills: ["JavaScript", "TypeScript", "React"],
// };
// console.log(person);
// // console.log(`My name is ${person.name} and I am ${person.age} years old.`);
// let favoriteLanguages1: string[];
// favoriteLanguages1 = ["Newari", "English", "Nepali"];
// let favoriteLanguage2: any[]; //loose ts powerfull
// favoriteLanguage2 = ["Newari", "English", "Nepali", 10, true];
// !Tuple
// const person: {
//   name: string;
//   age: number;
//   skills: string[];
//   productid: [number, string]; // Tuple
// } = {
//   name: "John",
//   age: 30,
//   skills: ["TypeScript", "React"],
//   productid: [1, "Laptop"],
// };
// person.productid = [2, "Laptop", "Extra"]; // Error: Tuple can only have 2 elements
// person. productid[1] = 20; // Error: Type 'number' is not assignable to type 'string'
// !Enum
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["Author"] = 1] = "Author";
    Role[Role["Read_User_Only"] = 2] = "Read_User_Only";
})(Role || (Role = {}));
var person = {
    name: "John",
    age: 30,
    skills: ["TypeScript", "React"],
    productid: [1, "Laptop"],
    role: Role.Author,
};
if (person.role === Role.Admin) {
    console.log("Admin");
}
else if (person.role === Role.Author) {
    console.log("Author");
}
else if (person.role === Role.Read_User_Only) {
    console.log("Read User Only");
}
else {
    console.log("Unknown role");
}
