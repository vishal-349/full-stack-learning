//map

let num = ["2", "4", "5"];

let result = num.map(function(n){
    return n*2
})

console.log(result);

//filter

let num2 = [1,2,3,4];

let filtered = num2.filter(function(n){
    return n===2;
})

console.log(filtered)

//sort numbers

const points = [40, 100, 1, 5, 25, 10];
let sorted =points.sort(function(a,b){
    return (a-b);
})

console.log (points);