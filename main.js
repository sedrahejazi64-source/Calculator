// This is my a new code
let result=document.getElementById("inputBox");
let btn=document.querySelectorAll('button');
 let expression="";
btn.forEach(function(ele){
  ele.onclick=function(){
    let value=ele.textContent;
    console.log(value);
    if(value==='='){
      expression=eval(expression);
      result.value=expression;
    }
    else if(value==='DEL'){
      expression=expression.slice(0,-1);
      result.value=expression;
    }
    else if(value==='AC'){
      expression="";
      result.value=expression;
    }
    else{
      expression+=value;
      result.value=expression;

    }
  }
});
// let result=document.getElementById("inputBox");
// let btn=document.querySelectorAll('button');
// console.log(btn);
// let expression="";
// btn.forEach(btn=>{
//     btn.addEventListener("click",()=>{
//        let value=btn.textContent;
//         if(value==='='){
//           expression=eval(expression);
//           result.value=expression;
//         }
//         else if(value==='AC'){
//           expression="";
//           result.value=expression;
//         }
//         else if(value==='DEL'){
//           expression=expression.slice(0,-1);
//           result.value=expression;
//         }
//        else {
//           expression+=value;
//           result.value=expression;

//         }
//    })
// });