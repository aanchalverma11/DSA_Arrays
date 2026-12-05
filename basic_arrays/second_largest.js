const arr=[1,2,3,4,5];
let largest=arr[0];
let sec_lar=-Infinity
for (let i=0;i<arr.length;i++)
{
    if(arr[i]>largest)
    {
        sec_lar=largest;
        largest=arr[i];
    }
    else if(arr[i]<largest && arr[i]>sec_lar)
    {
        sec_lar=arr[i];
    }

}
console.log("Largest: ",largest);
console.log("Second Largest: ",sec_lar);

