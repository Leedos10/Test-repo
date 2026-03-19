
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let btn4 = document.getElementById("btn4");
let btn5 = document.getElementById("btn5");
let reset = document.getElementById("reset");
let arr1 = document.getElementById("arr1");

const numbers = [ 1,3,6,8,10,23,4,67,2,33,5,6,1];
arr1.innerHTML = `Basic array of numbers  =  ${numbers.join(" ")}`
reset.onclick = ()=> arr1.innerHTML = `Currently, this array has the following content: ${numbers.join(" ")}`
btn1.onclick = ()=> arr1.innerHTML = `Basic array of numbers. Used array.join to turn to string  =  ${numbers.join(", ")}`;
btn2.onclick = returnOdd;
btn3.onclick = ()=> {
    arr1.textContent =`${ modNums.join(" ")}`
}
btn4.onclick = func1;



let modNums = numbers.map(x =>(x +10));

function returnOdd(){
    let oddNums = numbers.filter(x => x%2 !== 0);
    let evenNums = numbers.filter(x => x%2 == 0);

    arr1.innerHTML = `Odd numbers in the array: ${oddNums}<br> Even numbers in the array: ${evenNums}`
}
function func1(){
    let single = numbers.filter(x =>  x ==1);
    let newnums = [...new Set(numbers)]
    console.log(single);
    console.log(newnums)

}
