function sum(numb1,numb2){
    var sumOfNumbs =numb1 +numb2
    alert('sum of numbers =  '+ sumOfNumbs)
}


function diff(numb3,numb4){
    var diffOfNumbs=numb3 - numb4
    alert('diff of numbers =  '+ diffOfNumbs )
}


function dvd(numb5,numb6){
    var dvdOfNumbs=numb5 / numb6
    alert('Divident of numbers =  '+ dvdOfNumbs )
}

function mul(numb7,numb8){
    var proOfNumbs=numb7 * numb8
    alert('Product of numbers =  '+ proOfNumbs )
}


function check(a){
return typeof(a)
}
console.log(check(42));



var number =prompt("Enter Yor Number")
function checkEvenOdd(){
    if(number%2==0){
        alert("Number Is Even")
    } else{
        alert("NUmber Is Odd")
    }
}
checkEvenOdd()