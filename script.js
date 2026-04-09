let slides = document.querySelectorAll(".slide");
let index = 0;

/* emojis for each slide */
const effects = [
  ["💭","✨"],   // Slide 1
  ["🌸","💖"],   // Slide 2
  ["💞","❤️"],   // Slide 3
  ["😏","😂"],   // Slide 4
  ["💖","💍"],   // Slide 5
  ["😂","😈"],   // Slide 6
  ["💖","✨"]    // Slide 7
];

function next(){
  slides[index].classList.remove("active");
  index++;

  if(index < slides.length){
    slides[index].classList.add("active");
  }
}

function accepted(){
  next();
}

/* NEW floating animation */
setInterval(()=>{
  let el = document.createElement("div");

  let currentSet = effects[index] || ["💖"];
  let emoji = currentSet[Math.floor(Math.random()*currentSet.length)];

  el.innerHTML = emoji;
  el.classList.add("heart");

  el.style.left = Math.random()*100 + "vw";
  el.style.fontSize = (18 + Math.random()*12) + "px";

  document.body.appendChild(el);

  setTimeout(()=>el.remove(),5000);
},400);