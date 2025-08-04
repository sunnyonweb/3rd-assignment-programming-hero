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










/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if (fileName[0] ==='#'){
    console.log('Store');
}
else if (fileName.includes('.pdf')) {
    console.log('Store');
}
else if (fileName.includes('.docx')) {
    console.log('Store');
}
else{
    console.log('Delete');
}