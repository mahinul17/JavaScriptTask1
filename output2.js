// Student: Maruf Age: 20
// Grade A
// Marks List
// 1
// 2
// 3
// 4
// 5
// Letters in Name
// M
// a
// r
// u
// f
// Maruf Result Processed

function studentInfo(name, ageStr, markStr){

let age = Number(ageStr); // "20" -> 20
let marks = Number(markStr); // "70" -> 70

let total = marks + 10; // 70 + 10 = 80

let text = "Student: " + name + " Age: " + age;

console.log(text); // Student: Maruf Age: 20

if(total >= 80){
console.log("Grade A"); // Grade A
}
else if(total >= 60){
console.log("Grade B");
}
else{
console.log("Grade C");
}

console.log("Marks List"); // Marks List

for(let i = 1; i <= 5; i++){
console.log(i); // 1 2 3 4 5
}

console.log("Letters in Name"); // Letters in Name

for(let letter of name){
console.log(letter); // M a r u f
}

return name + " Result Processed";

}

let result = studentInfo("Maruf","20","70");

console.log(result); // Maruf Result Processed