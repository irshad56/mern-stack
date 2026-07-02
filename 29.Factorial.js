function fact(n){
    if(n<=1){
        return 1;
    }
    else{
        return n*fact(n-1);
    }
}
let facts = Number(fact(5));
console.log(`Factorial of 5 is: ${facts}`);