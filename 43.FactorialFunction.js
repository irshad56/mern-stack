function factorial(n){
    if(n<=1){
        return 1;
    }
    else{
        return n*factorial(n-1);
    }
}

let facts = Number(factorial(5));
console.log(`Factorial of 5 is: ${facts}`);