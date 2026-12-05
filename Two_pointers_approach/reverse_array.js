const arr=[1,2,3,4,5];
console.log(arr);
let left=0;
let n = arr.length-1;
let right=n;
let temp;

for (let i =0;i<n;i++)
{
    if(left<right)
    {
        temp=arr[left];
        arr[left]=arr[right];
        arr[right]=temp;
    }
    left++;
    right--;
}
console.log(arr);