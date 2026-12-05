const arr = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5];
let uniqueArr = [];
for (let i = 0; i < arr.length; i++) {
    let j = i + 1;
    if (arr[i] != arr[j]) {
        uniqueArr.push(arr[i]);
        j = j + 1;

    }
    j++;


}
console.log(uniqueArr);