function createStar(){

    const star = document.createElement("div");

    star.className = "star";

    star.innerHTML = "✦";

    star.style.left = Math.random()*100 + "vw";

    star.style.fontSize =
        (Math.random()*15+10) + "px";

    document.body.appendChild(star);

    setTimeout(()=>{
        star.remove();
    },8000);

}

setInterval(createStar,400);