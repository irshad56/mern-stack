let c  = 0;
let str = "Irshad is a good boy";
for(let i=0;i<str.length;i++){
    c++;
}

let freq = 0;
let dic = {};
for(let i=0;i<str.length;i++){
    if(dic[str[i]]){
        dic[str[i]]++;
    } else {
        dic[str[i]] = 1;
    }
}
console.log(`Character frequencies in ${str} are:`, dic);