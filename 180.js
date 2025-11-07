let a = [1, 2, 3, 4];
let b = [3, 4, 5, 6];
let fusion = [...new Set([...a, ...b])];
console.log(fusion);
