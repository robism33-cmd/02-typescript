let array: typeof: number[] = [1, 2, 3, 4, 5];
array.forEach((value) => {
  console.log(value);
});


let array1: typeof: string[] = ["a", "b", "c"];
array1.forEach((value) => {
  console.log(value);
});
array1.push("d");
console.log(array1);

array1.push ("e");
console.log(array1);

array1.pop();
console.log(array1);
 array1.pop(2);
console.log(array1);