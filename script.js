let para=document.getElementById("count");
let Decrease=document.getElementsByClassName("btn1")[0];
let Increase=document.getElementsByClassName("btn2")[0];
let clr=document.getElementsByClassName("clr")[0];
let error=document.getElementById("error");

let count=0;


Increase.addEventListener("click", ()=>{
    count++;
    para.textContent=count;
    error.style.display="none";
    clr.style.display="inline-block";
})



Decrease.addEventListener("click",()=>{
if(count > 0){
        count--;
        para.textContent = count;
        error.style.display = "none"; 
        if(count === 0){
            clr.style.display = "none";
        }
    } else {
        error.style.display = "block";  // <-- error yaha dikhana h
    }
});



clr.addEventListener("click", ()=>{
    count=0;
    para.textContent=count;
    error.style.display="none";
    clr.style.display="none";
})