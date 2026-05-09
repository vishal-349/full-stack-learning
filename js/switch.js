let fruit= "apple"

switch(fruit){

case "apple":
    console.log("red");
break;

case "banana":
    console.log("yellow");
    break;

    default:
        console.log("no color")
}

//Multiple Cases (Same Output)

let day=6;

switch (day){

case 6:
    case 7:
        console.log("weekend")
        break;

        default:
            console.log("weekday")
}