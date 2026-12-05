const str="aanchla";
let n=str.length-1;
let check=true;
for (let i=0;i<str.length;i++)
{
    if(str[i]!=str[n])
    {
       check=false;
        break;
    }
  n--;

}
  if(check==true)
  {
     console.log("palindrome")
  }
  else
  {
    console.log("NOT a PALINDROME!!");
  }
