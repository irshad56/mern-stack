// push() - adds an element to the end of the array
// pop() - removes the last element of the array
// shift() - removes the first element of the array
// unshift() - adds an element to the beginning of the array
// includes() - checks if an element is present in the array
// indexOf() - returns the index of the first occurrence of an element in the array
// lastIndexOf() - returns the index of the last occurrence of an element in the array
// reverse() - reverses the order of the elements in the array
// sort() - sorts the elements of the array in ascending order
// concat() - merges two or more arrays
// join() - joins the elements of the array into a string
//-------------------------------------------
// map() - creates a new array with the results of calling a provided function on every element in the calling array
// filter() - creates a new array with all elements that pass the test implemented by the provided function
// reduce() - applies a function against an accumulator and each element in the array (from left to right) to reduce it to a single value
// find() - returns the value of the first element in the array that satisfies the provided testing function

let a=[8,18,35,36,56,59];
console.log(`The array is ${a}`);
a.push(65); // adds 65 to the end of the array
console.log(`The array after push is ${a}`);
a.pop();
console.log(`The array after pop is ${a}`);
a.shift();
console.log(`The array after shift is ${a}`);
a.unshift(5);
console.log(`The array after unshift is ${a}`);
console.log(`The array includes 35: ${a.includes(35)}`);
console.log(`The index of 36 is ${a.indexOf(36)}`);
console.log(`The last index of 36 is ${a.lastIndexOf(36)}`);
a.reverse();
console.log(`The array after reverse is ${a}`);
a.sort();
console.log(`The array after sort is ${a}`);
let b=[1,2,3];
console.log(`The concatenated array is ${a.concat(b)}`);
console.log(`The array joined as a string is ${a.join(', ')}`);

console.log(`---------------`);
let c=a.map((x)=>x*2);
console.log(`The array after map is ${c}`);
let d=a.filter((x)=>x>30);
console.log(`The array after filter is ${d}`);
let e=a.reduce((acc,x)=>acc+x,0);
console.log(`The sum of the array elements is ${e}`);
let f=a.find((x)=>x>30);
console.log(`The first element greater than 30 is ${f}`);