let c = 0;
let sentence = "Irshad is a good boy";
for(let i=0;i<sentence.length;i++){
    if(sentence[i] == " "){
        c++;
    }
}
console.log(`Number of words in the sentence is: ${c+1}`);