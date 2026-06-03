const exploreBtn = document.getElementById("exploreBtn");
exploreBtn.addEventListener("click", () => {
  document.querySelector("#about")
    .scrollIntoView({ behavior: "smooth" });
});
const text =[
  "BCA Student",
  "Frontend Developer",
  "Future Full Stack Developer",
  "PHP Developer"
];

let count = 0;
let index = 0;

let currentText = "";
let letter = "";

function type(){
  if(count === text.length){
    count = 0;
  }
  currentText = text[count];

  letter = currentText.slice(0,++index);
  
  document.getElementById("typing-text").textContent = letter;

  if(letter.length === currentText.length){
    count++;
    index = 0;

    setTimeout(type,1000);
      
    
  } else{
    setTimeout(type,120);
  }

}
type();

const menuToggle =
document.querySelector(".menu-toggle");

const navLinks =
document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});


const hiddenElements =
document.querySelectorAll(".hidden");

window.addEventListener("scroll",() => {

  hiddenElements.forEach((element) => {

    const elementTop =
    element.getBoundingClientRect().top;
   

    const windowHeight=
    window.innerHeight;
    

    if(elementTop < windowHeight - 100

    ){

      element.classList.add("show");
    }
    else{
      element.classList.remove("show");
    }

  });
}


);

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop =
    section.offsetTop;

    const sectionHeight =
    section.clientHeight;

    if(pageYOffset >= sectionTop - 250 && 
      pageYOffset < sectionTop + sectionHeight -250
    )
    {

      current = section.getAttribute("id");
    }

  });

  navItems.forEach((link) => {

    link.classList.remove("active");

    if(
      link.getAttribute("href")
      === `#${current}`
    ){

      link.classList.add("active");
    }

  });

});

const navLinkItems =
document.querySelectorAll(".nav-links a");

navLinkItems.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

  });

});

const themeButton = 
document.querySelector(".theme-toggle");

if(localStorage.getItem("theme")==="light"){
  document.body.classList.add("light-theme");

  themeButton.textContent = "☀️";
}

themeButton.addEventListener("click",() => {

  document.body.classList.toggle("light-theme");
  
  if(
    document.body.classList.contains("light-theme")
  )
  {

      themeButton.textContent = "☀️";
      localStorage.setItem("theme","light");
    }
    else{

      themeButton.textContent = "🌙";
      localStorage.setItem("theme","dark");


    }
  
});


const scrollBar =
document.querySelector(".scroll-bar");

window.addEventListener("scroll", () => {

  const totalHeight =
  document.documentElement.scrollHeight
  - window.innerHeight;

  const progress =
  (window.pageYOffset / totalHeight) * 100;

  scrollBar.style.width = `${progress}%`;

});

const glow = 
document.querySelector(".cursor-glow");

if (window.innerWidth > 768){
window.addEventListener("mousemove",(event) =>{

 

  glow.style.left = `${event.clientX}px`;

  glow.style.top = `${event.clientY}px`;
})
};

