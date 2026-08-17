
const navbar = document.querySelector(".nav-container");
document.addEventListener("mousemove", (e) => {
  if (e.clientY < 50) {
   
    navbar.style.top = "0";
  } else {
    navbar.style.top = "-100px";
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const skillsSection = document.querySelector("#skills");

  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillsSection.classList.add("show");
          observer.unobserve(skillsSection); 
        }
      });
    },
    {
      threshold: 0.5, 
    }
  );

  observer.observe(skillsSection);


  const startButton = document.getElementById("startButton");
  startButton.addEventListener("click", function (event) {
    event.preventDefault();
    skillsSection.scrollIntoView({ behavior: "smooth" });
  });
});

new Swiper(".swiper-container-one", {
  slidesPerView: 3,
  spaceBetween: 30,
  centeredSlides: true,
  loop: true,
  pagination: {
    clickable: true,
    type: "fraction",
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

new Swiper(".swiper-container-two", {
  slidesPerView: 3,
  spaceBetween: 30,
  slidesPerGroup: 3,
  loop: true,
  loopFillGroupWithBlank: true,
  pagination: {
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

function changeToggle() {
  var content = document.getElementById("team-swiper-wrapper");
  if (content.style.display === "none") {
    content.style.display = "block";
  } else {
    content.style.display = "none";
  }
}

new Swiper(".swiper-container-three", {

  direction: "vertical",
  slidesPerView: 2,
  spaceBetween: 20,
  centeredSlides: true,
  loop: true,
  
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

new Swiper(".swiper-container-four", {
  // slidesPerView: 1,
  // spaceBetween: 30,
  // slidesPerGroup: 3,
  loop: true,
  // loopFillGroupWithBlank: true,
  pagination: {
    // clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

function changeShowMaxContent() {
  var ele = document.getElementById("gallery-grid");
  ele.classList.toggle("show");
}

function changeShowProjectOne() {
  var element = document.getElementById("mark-project-one");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}
function changeShowProjectTwo() {
  var element = document.getElementById("mark-project-two");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

function changeShowProjectThree() {
  var element = document.getElementById("mark-project-three");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

function changeShowProjectFour() {
  var element = document.getElementById("mark-project-four");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

function changeShowProjectFive() {
  var element = document.getElementById("mark-project-five");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

function changeShowProjectSex() {
  var element = document.getElementById("mark-project-sex");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

function changeShowProjectSeven() {
  var element = document.getElementById("mark-project-seven");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

function changeShowProjectEight() {
  var element = document.getElementById("mark-project-eight");
  if (element.style.display === "none") {
    element.style.display = "block";
  } else {
    element.style.display = "none";
  }
}

function changeCloseMarkOne() {
  var element = document.getElementById("mark-project-one");
  element.style.display = "none";
}

function changeCloseMarkTwo() {
  var element = document.getElementById("mark-project-two");
  element.style.display = "none";
}

function changeCloseMarkThree() {
  var element = document.getElementById("mark-project-three");
  element.style.display = "none";
}

function changeCloseMarkFour() {
  var element = document.getElementById("mark-project-four");
  element.style.display = "none";
}

function changeCloseMarkFive() {
  var element = document.getElementById("mark-project-five");
  element.style.display = "none";
}

function changeCloseMarkSex() {
  var element = document.getElementById("mark-project-sex");
  element.style.display = "none";
}

function changeCloseMarkSeven() {
  var element = document.getElementById("mark-project-seven");
  element.style.display = "none";
}

function changeCloseMarkEight() {
  var element = document.getElementById("mark-project-eight");
  element.style.display = "none";
}
