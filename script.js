// alert ( "This is a placeholder for the script.js file. Please ensure to add your JavaScript code here." );
document.addEventListener("DOMContentLoaded", function()  {
    // decla de var
    const btnCouleur = document.getElementById("change-color-btn");
    //div
    const boitecouleur = document.getElementById("color-box");
    // evenements
    function getRandomColor() {
        const randomColor = Math.floor(Math.random() * 16777215).toString(16);
        return `#${randomColor}`;
    } 
   btnCouleur.addEventListener("click", function() {
    boitecouleur.style.backgroundColor = getRandomColor();
   });
   function restoreColor() {
       boitecouleur.style.backgroundColor = "white";
   }
    const resetBtn = document.getElementById("reset-btn");
    resetBtn.addEventListener("click", restoreColor);
});
 