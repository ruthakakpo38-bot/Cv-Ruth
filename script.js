console.log("CV Ruth AKAKPO chargé avec succès");

const skills = document.querySelectorAll(".bar div");

skills.forEach(skill => {

  skill.style.width = "0";

  setTimeout(() => {

    if(skill.classList.contains("html")){
      skill.style.width = "75%";
    }

    if(skill.classList.contains("sql")){
      skill.style.width = "80%";
    }

    if(skill.classList.contains("office")){
      skill.style.width = "90%";
    }

  },500);

});
