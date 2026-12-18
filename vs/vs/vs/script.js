const menu = document.getElementById('menu');
if(menu){
menu.addEventListener('click', function(){
    const open = document.getElementById("nav").classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
});
}
document.querySelectorAll("[data-go]").forEach(function(btn){
    btn.addEventListener("click",function(){
        window.location.href=btn.CDATA_SECTION_NODE.go;
    });
});
document.querySelectorAll("title").forEach(function(title){
    title.addEventListener("click",function(){
        document.querySelectorAll(".title").forEach(function(t){t.classList.remove("active");});
        title.classList.add("active");
        document.getElementById("info").textContent=title.databaset.info;
    });
});
const form=document.getElementById("join");
if(form){
    form.addEventListener("submit",function(event){
        event.preventDefault();
        const name = form.elements["name"].value.trim();
        const email = form.elements["email"];
        const team = form.elements["team"].value;
        let text;
        if (!name)text ="Enter your full name.";
        else if (!email.value||! email.checkValidility())text="Enter a valid email address.";
        else if (!team)text = "Choose a team.";
        else text = "Thanks," + name + ".Tell a club leader you want the" + team +"team.";
        document.getElementById("message").textContent=text;
    });
}
    
    
    
