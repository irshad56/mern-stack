let n=6;
let f=0;
for(let i=2;i<Math.sqrt(n);i++){
    if(n%i==0){
        f=1;
        console.log(`${n} is not a prime number`);
        break;
    }
}
if(f==0){
    console.log(`${n} is a prime number`);
}