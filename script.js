console.log("Portfolio Loaded 🚀");

document.querySelectorAll(".card").forEach(card=>{
    card.style.opacity="0";
    card.style.transform="translateY(20px)";

    setTimeout(()=>{
        card.style.transition="0.8s";
        card.style.opacity="1";
        card.style.transform="translateY(0)";
    },300);
});
