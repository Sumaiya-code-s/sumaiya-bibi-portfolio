const aboutTabs = document.querySelectorAll(".tab");
const aboutContent = document.querySelectorAll(".tab-content");

document.addEventListener("DOMContentLoaded", () => {
  if (aboutTabs.length > 0) {
    aboutTabs[0].click();
  }
});

aboutTabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();

    aboutTabs.forEach((a) => {
      a.classList.remove("active");
    });
    tab.classList.add("active");

    aboutContent.forEach((c) => {
      c.classList.remove("active");
    });

    const activeTab = tab.dataset.section;
    const targetSection = document.getElementById(activeTab);
    if (targetSection) {
      targetSection.classList.add("active");
    }

    if (activeTab === "experience") {
      const experiences = document.querySelector(".experience-list");

      const experienceList = [
        {
          id: 1,
          position: "Team Lead and Developer",
          title: "Music System (DSA Project)",
          details:
            "Led my group to build a music system using data structures.Managed tasks,helped teammates solve coding issues.",
        },
        {
          id: 2,
          position: "Developer",
          title: "Real-Time Chat Box",
          details:
            "Built a working chat application using Socket.io to understand real-time client-server messaging and connection flow.",
        },
        {
          id: 3,
          position: "Developer",
          title: "Sudoku Game",
          details:
            "Created an interactive Sudoku game with proper game rules, logic validation, and a simple user experience.",
        },
      ];

      const experienceContent = experienceList
        .map((ele) => {
          return `
            <div class="experience-box" data-id="${ele.id}">
              <h4>${ele.position}</h4>
              <div class="title">
                <span></span>
                <p>${ele.title}</p>
              </div>
              <p>${ele.details}</p>
            </div>
          `;
        })
        .join("");

      if (experiences) {
        experiences.innerHTML = experienceContent;
      }
    }
    else if(activeTab === "education"){

        const education =document.querySelector
        (".education-list");

       const educationList=[
        {

        id: 1,
        date: "2024-2028",
        degree:"Bachelor of Computer Science (BSCS)",
        institution: "University of Managment and Technology (UMT)",
        details:"Studying core computer science concepts including DSA, systems programming in C++, web development, and cross-platform mobile apps with React Native."
       },{
        id:2,
        date:"2022-2024",
        degree:"FSC Pree Engineering",
        institution:" Kips College",
        details: "completed fsc pre Engineering with 78%.Built a strong academic foundation and early interest in learning and problem-solving.",
       },{
        id: 3,
        date:"2020-2022",
        degree:"Matriculation",
        institution:"A-1 Girls High School",
        details:"Done matric in Biology with 74% .Built a strong academic foundation in mathematics, physics, and core science subjects while developing consistent study habits and analytical thinking.",
       },];
       const educationContent=
       educationList.map((ele)=>{
        return`
         <div class="experience-box" data-id="${ele.id}">
              <h4>${ele.date}</h4>
              <h3>${ele.degree}</h3>
              <div class="title">
                <span></span>
                <p>${ele.institution}</p>
              </div>
              <p>${ele.details}</p>
            </div>
          `;
        
       })
       .join("");

       if(education){
        education.innerHTML=educationContent;
       }

    }
    else if(activeTab==="skills"){
        const skills =document.querySelector(".skill-list");
        const skillList =[{
            id:1,
            name:"JavaScript",
            icon: "assests/js.png",
        },{
            id:2,
            name:"HTML",
            icon:"assests/html.png",
        },{
            id:3,
            name:"C++",
            icon:"assests/c++.png",
        },{
            id:4,
            name:"CSS",
            icon:"assests/css.png",
        },
    {
        id:5,
        name:"React JS",
        icon:"assests/react.png"
    },{
        id:6,
        name:"Node JS",
        icon:"assests/node.png"
    },];
    const skillContent= skillList.
    map((ele)=>{
        return`
        <div class="skill-box" key=${ele?.id}>
        <img src="${ele?.icon}"
         alt=${ele?.name} title=${ele?.name} loading="lazy"/>
        </div>
        `;
    })
    .join("");
    if(skills){
        skills.innerHTML=
        skillContent;
    }
    }
    else if(activeTab==="about-me"){
        const myInfo=document.querySelector(".my-info");
        const infoList=[{
            id:1,
            icon:"fa-solid fa-user",
            key: "Name: ",
            value: "Sumaiya Bibi",
        },{
            id:2,
            icon:"fa-solid fa-user-graduate",
            key: "Field: ",
            value: "Computer Science",

        },{
            id:3,
            icon:"fa-solid fa-globe",
            key: "Country: ",
            value: "Pakistan",
        },{
            id:4,
            icon:"fa-solid fa-envelope",
            key: "Email: ",
            value: "sumaiyagohar638@gmail.com",

        },{
            id:5,
            icon:"fa-solid fa-language",
            key: "Language: ",
            value: "Urdu and English",
        },];
        const infoContent= infoList.map((ele)=>{
            return`
            <div class="info-box" key="${ele?.id}">

            <span><i class="${ele?.icon}"></i></span>
            <span>${ele?.key}</span>
            <span>${ele?.value}</span>
            
            </div>
            `;
        })
        .join("");

        if(myInfo){
            myInfo.innerHTML=infoContent;
        }
    }
  });
});

