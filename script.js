window.next = function(){
  let slides = document.querySelectorAll(".slide");
  let active = document.querySelector(".slide.active");

  let index = Array.from(slides).indexOf(active);

  active.classList.remove("active");

  if(index + 1 < slides.length){
    slides[index + 1].classList.add("active");
  }
};