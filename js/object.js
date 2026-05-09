// // person={name:"vishal" ,lastName:"tyagi"
// //  }

// //  console.log(person.name, " ", person.lastName)





// const person ={

//     firstName:"vishal",
//     lastName:"tyagi",

//     fullname:function(){

// return firstName + " " +lastName

//     }

// }

// console.log(person.fullname());




// const person ={

// name:"vishal",
// city:"gurgaon",
// age:29,

// }

// let text ="";

// for(let x in person){

// text+= person[x] + " ";

// };

// console.log(text);




// const person ={

// name:"vishal",
// city:"gurgaon",
// age:29,

// }


// const myArray = Object.values(person);

// let text = myArray.toString();

// console.log (text);


const fruits ={

banana:300,
apple:200,
guava:100,

}

let text ="";

for(let [fruit , value] of Object.entries(fruits) )
   
    {


        text+= fruit + ":" + value + "\n";

}

console.log(text);