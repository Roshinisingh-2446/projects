const form = document.querySelector('form');

//this usecase will give you empty value
//const weight=parseInt(document.querySelector('#weight').value);

form.addEventListener('submit' , function(e){
 e.preventDefault();//to stop the default action submit in browser

 const height=parseInt(document.querySelector('#height').value);//bracket for convert the num to string
 const weight=parseInt(document.querySelector('#weight').value);
 const result= document.querySelector('#result');//it is just element

 if( height === ''||height<=0 || isNaN(height)){
   result.innerHTML = `please give a valid height  ${height}`;
}
// result.innerHTML = `${height}`;
  else if( weight === ''||weight<=0 || isNaN(weight)){
   result.innerHTML = `please give a valid weight  ${weight}`;
}
 else{
  const bmi = (weight / ((height*height)/10000)).toFixed(2);
  //show the result
  // result.innerHTML = `<span>${bmi}</span>`;

if(bmi < 18.6){
 result.innerHTML = `BMI : ${bmi} , Under weight`;
}
else if(bmi => 18.6 && bmi <= 24.9){
 result.innerHTML = `BMI : ${bmi} , Normal range `;
}
else{
  result.innerHTML = `BMI :${bmi} , Over weight`;
}
}
});