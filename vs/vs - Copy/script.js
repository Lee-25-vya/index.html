let clicks=0;
const btn=document.querySelector("#btn");
const out=document.querySelector("#out");

btn.addEventListener("click",(){
    clicks++;
    out.textContent="next;
    console.log("Button clicked",clicks);
});
