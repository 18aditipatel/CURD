
let createBtn = document.querySelector("#create-user");
let formDiv = document.querySelector(".formDiv");
let closeBtn = document.querySelector("#closeBtn")
let form = document.querySelector("form");
let userContainer = document.querySelector(".user-container")

let userArray = [];

let isUpdated = false;
let indexOfUpdatedUser = null;

let renderUI = () => {
    userContainer.innerHTML = "";
    userArray.forEach((val, index) => {
        userContainer.innerHTML += `<div class="user-card">
            <div class="img">
                <img src="${val.imageUrl}" 
                alt="profile pic here">
            </div>

            <div class="text">
                <p id="name">"${val.name}"</p>
                <p id="email">"${val.email}"</p>
            </div>

            <div class="btns">
                <button onclick="updateUser(${index})">Update</button>
                <button onclick="deleteUser(${index})">Delete</button>
            </div>
        </div>`;
    });
    
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let name = form[0].value;
    let email = form[1].value;
    let imageUrl = form[2].value;

    let Userobj = {
        name: name,
        email: email,
        imageUrl: imageUrl,
    };

    if(isUpdated){
        userArray[indexOfUpdatedUser] = Userobj;
        isUpdated = false;
        indexOfUpdatedUser = null;
    } else{
        userArray.push(Userobj);
    }
    
    renderUI();

    form.reset();
    formDiv.style.display = "none";
})


createBtn.addEventListener("click", () => {
    form.reset();
    formDiv.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    formDiv.style.display = "none";
})

let deleteUser = (index) => {
    userArray.splice(index, 1);
    renderUI(); 
}

let updateUser = (index) => {
    indexOfUpdatedUser = index;
    isUpdated = true;

    let userForUpdate = userArray[index];
    
    formDiv.style.display = "flex";
    form[0].value = userForUpdate.name;
    form[1].value = userForUpdate.email;
    form[2].value = userForUpdate.imageUrl;
}

