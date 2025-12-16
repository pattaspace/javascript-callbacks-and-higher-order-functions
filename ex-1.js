// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) {
  return previousSalary + 5000;
}

function forEach(array, operation) {
  const result = [];

for (let i = 0; i < array.length; i++) {
  result.push(operation(array[i]));
}

return result;

}

// 

let newEmployeeSalaries = forEach(employeeSalaries, addSalary5000);

console.log(newEmployeeSalaries); // [25005, 45000, 37000, 19500, 349000]

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
// addSalary5000 เพราะ เป็น Argument ให้กับฟังชั่นอื่น  forEach

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
//forEach  เพราะเป็นฟังชั่นที่รับฟังชั่นอื่นมาเป็น parameter
====================================
*/
