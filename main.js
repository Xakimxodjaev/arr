// const arr = [2, 4, 5, 7, "dfg", "fgmnh", 345, 567]
// arr[1] = 87
// console.log(arr.length);
// console.log(arr[arr.length - 1]);
// const lastelement = arr.pop();
// const firstelement = arr.shift();
// const lastelement = arr.push(111)
// const firstelement = arr.unshift(111)
// console.log(arr.at(2));
// // const newArr = arr.slice(2, 5);
// const newArr = arr.splice(2, 3, 100, 200, 300);
// console.log(newArr, arr);






 


// let massiv = [1, 2, 3, 4, 5, 6,];

// let user = +prompt("massivni top");

// if (user === massiv.length) {
//     alert("massivni topdin");
// }
// else{
//     alert("massivni topmadin");
// 

// let element = ["banan", "uzum", "anor"];

// let user = prompt("yangi element kiriting");

// if (element.includes(user)) {
//     alert("element massivda bor");
// }
// else{
//     element.push(user);
//     alert("element massivga qoshildi");
// }

// console.log(element);


// let arr = ["uzum", "anor", "olma"];

// let deletel = arr.pop();
// alert("ochirilgan element: " + deletel);

// if(arr.includes(deletel)){
//     alert( deletel + " massivda bor");
// }
// else{
//     alert( deletel + " massivda yoq");
// }

// console.log(arr);



// let arr = ["uzum", "anor", "olma"];

// let delet = arr.shift();
// alert("ochirilgan element: " + delet);

// if(arr.includes(delet)){
//     alert( delet + " massivda bor");
// }
// else{
//     alert( delet + " massivda yoq");
// }

// console.log(arr);



// let arr = ["uzum", "anor", "olma"];
// let user = prompt("yangi element kiriting");

// let newelement = arr.unshift(user);
// alert("yangi element: " + user);

// if(arr[0] === newelement){
//     alert(user + " massivga qoshildi");
// }
// else{
//     alert(user + " massivga qoshilmadi");
// }

// console.log(arr);



// let arr = ["uzum", "anor", "olma", "banan" , "kivi" , "tarvuz" , "apelsin"];

// let start = +prompt("boshlanish indexini kiriting");
// let end = +prompt("tugash indexini kiriting");

// let sl = arr.slice(start, end);
// alert("berilgan bolak " + sl);

// console.log(sl);





// let arr = ["olma", "banan", "uzum", "gilos"];


// console.log(arr.length);
// alert("Massiv uzunligi: " + arr.length);


// if (confirm("Bitta element o‘chirilsinmi?")) {
//   arr.pop(); // oxirgi elementni o‘chiradi
// }


// console.log(arr);
// alert("Yangi uzunligi: " + arr.length);



let arr = ["olma", "banan", "uzum", "gilos"];

console.log(arr);

alert("Massiv uzunligi: " + arr.length);

if (confirm("Bitta element o‘chirilsinmi?")) {
  arr.pop();
  alert("yangi uzunligi: " + arr.length);

}

else {
    alert("hech narsa ozgarmadi  " + arr.length); 
    
}

console.log(arr);
