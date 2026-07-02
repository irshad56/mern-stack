let name = "aba";

let l=0;
let f=0
let r = name.length-1;
while(l<r){
    if(name[l]!=name[r]){
        console.log(`${name} is not a palindrome`);
        f=1;
        break;
    }
    l+=1;
    r-=1;
}
if(f==0){
    console.log(`${name} is a palindrome`);
}