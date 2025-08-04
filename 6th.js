/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
var presentSalary = startingSalary;
for (var year = 1; year <= experience; year++) {
  presentSalary = presentSalary + (presentSalary*5/100);
}
console.log(presentSalary.toFixed(2));