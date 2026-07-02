function isPrime(n){
    for(let i=2;i<=Math.sqrt(n);i++){
        if(n%i==0){
            return false;
        }
    }
    return true;
}

isPrime(7) ? console.log("7 is a prime number") : console.log("7 is not a prime number");