// console.log("Script running")
// document.querySelector(".cross").style.display = 'none';
// document.querySelector(".ham").addEventListener("click",()=>{
//     document.querySelector(".sidebar").classList.toggle("sidebarGo")
//     if(document.querySelector(".sidebar").classList.contains("sidebarGo")){
//         document.querySelector('.ham').style.display='inline'
//         document.querySelector('.cross').style.display='none'
//     }
//     else{
//         document.querySelector('.ham').style.display='none'
//          document.querySelector('.cross').style.display='inline'
       
//     }
// });
console.log("Script running");
const sidebar = document.querySelector(".sidebar");
const hamIcon = document.querySelector(".ham");
const crossIcon = document.querySelector(".cross");

crossIcon.style.display = 'none';

hamIcon.addEventListener("click", () => {
    sidebar.classList.toggle("sidebarGo");

    if (sidebar.classList.contains("sidebarGo")) {
        hamIcon.style.display = 'inline';
        crossIcon.style.display = 'none';
    } else {
        hamIcon.style.display = 'none';
        setTimeout(()=>{
        crossIcon.style.display = 'inline';
    },300);
    }
});

crossIcon.addEventListener("click", () => {
    sidebar.classList.add("sidebarGo"); // Hide the sidebar
    crossIcon.style.display = 'none'; // Hide the cross icon
    hamIcon.style.display = 'inline'; // Show the menu icon
});