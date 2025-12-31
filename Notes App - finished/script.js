let notesContainer = document.querySelector(".notes-container");
let createBtn = document.getElementById("btn");
let InputBox = document.querySelector(".input-box");

createBtn.addEventListener("click", ()=>{
    let createNotes = document.createElement("p");
    createNotes.className = "input-box";
    let img = document.createElement("img");
    img.src = "delete.png";
    img.className = "delete";
    createNotes.appendChild(img);
    createNotes.setAttribute("contenteditable","true");
    notesContainer.appendChild(createNotes);
    updateStorage();
});


notesContainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
        updateStorage();
    }

    if(e.target.tagName === "P"){
        let notes = document.querySelectorAll(".input-box");
        notes.forEach((nt)=>{
            nt.onkeyup = function(){
                updateStorage();
            }
        });
    }
});

function updateStorage(){
    localStorage.setItem("notes", notesContainer.innerHTML);
}
function showStorage(){
    notesContainer.innerHTML = localStorage.getItem("notes");
}
showStorage();

document.addEventListener("keydown", (event) => {
    if(event.key === "Enter"){
            event.preventDefault();
    }
}
);

