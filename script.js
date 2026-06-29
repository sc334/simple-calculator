function add(num1,num2){
    return num1 + num2;
}
function sub(num1,num2){
    return num1 - num2;
}
function multi(num1,num2){
    return num1 * num2;
}
function div(num1,num2){
    return num1 / num2;
}

function calculate(operater){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

   let resultvalue = 0;

   if(operater === '+'){
    resultvalue = add(num1,num2);
   }

   else if(operater === '-'){
    resultvalue = sub(num1,num2);
   }

   else if(operater === '*'){
    resultvalue = multi(num1,num2);
   }

   else if(operater === '/'){
    resultvalue = div(num1,num2);
   }

   document.getElementById("result").innerText = "Result =  " + resultvalue;


}
