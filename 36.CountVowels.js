let word = "Irshad is a good boy";
let vow="aeiouAEIOU"
let count=0;
for(let i=0;i<word.length;i++){
    if(vow.includes(word[i])){
        count++;
    }
}
console.log(`Number of vowels in ${word} is ${count}`);