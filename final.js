/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var share = area /2 ;
console.log(share);



/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here
if (money >= 25000) {
    console.log('Laptop');
}
else if (money >= 10000) {
    console.log('Cycle');
}
else {
    console.log('Chocolate');
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for (var day = 1; day <= lastDay; day++) {
  if (day % 3 == 0) {
    console.log(day+ " - medicine");
  } else {
    console.log(day+ " - rest");
  }
}


/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.pdf.docx";
//write your code here
if (fileName[0] ==='#'){
    console.log('Store');
}
else if (fileName.slice(-4)==='.pdf') {
    console.log('Store');
}
else if (fileName.slice(-5)==='.docx') {
    console.log('Store');
}
else{
    console.log('Delete');
}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
console.log(student.name+student.roll+'.'+student.department+'@ph.ac.bd');



/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
var presentSalary = startingSalary;
for (var year = 1; year <= experience; year++) {
  presentSalary = presentSalary + (presentSalary*5/100);
}
console.log(presentSalary.toFixed(2));






























