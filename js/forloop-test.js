// // for (let i = 1; i <= 5; i++) {   // outer loop
  
// //   let pattern = "";

// //   for (let j = 1; j <= i; j++) { // inner loop
// //     pattern += "* ";
// //   }

// //   console.log(pattern);
// // }


// //* pattern with spaces

// for(i=1; i<=5; i++){

// let pattern="";

// for(j=1; j<=5-i; j++){
//   pattern +=" ";
// }

// for(k=1; k<=i; k++){

//   pattern+="*";
// }


// console.log(pattern);
// }


// //center aligned star pattern

// let n =5;

// //row
// for(i=1; i<=n;i++){

// let pattern="";

// //spaces
// for(j=1;j<=n-i;j++){
// pattern+=" ";
// }


// //stars
// for(k=1; k<=2*i-1;k++){
//   pattern+="*"
// }

// console.log(pattern)

// }


// even number

// for(i=1; i<=10; i++){

// if(i%2===0){
//   console.log(i);
// }

// }

//odd number

// for(i=1; i<=10; i++){
//   if(i%2===1){
//     console.log(i)
//   }
// }


// prime number

let num=7;
let count=2;

for(i=1;i<=num;i++){

  if(num%i===0){
    count++;
  }
}

if(count===2){
  console.log("is prime");
} else {
  console.log("not prime")
}

//leap year
let year=2024;
if ((year%4===0 && year%100!==0)||(year%400===0)){
  console.log("leap year")
}else{
  console.log("not a leap year")
}