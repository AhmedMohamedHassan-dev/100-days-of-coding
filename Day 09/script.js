// document.getElementById("university-header")
// document.getElementsByClassName("location")
// document.querySelectorAll("p")
// document.getElementById("student-name")
// document.getElementById("department")
// document.getElementById("status")
// document.getElementById("background-btn")
// document.getElementById("name-btn")
// document.getElementById("status-btn")
// document.getElementById("department-btn")


document.getElementById("university-header").textContent="USS Student Management System"
document.getElementsByClassName(".location").textContent="Baidoa, Southwest State, Somalia"
document.querySelectorAll("p")
document.getElementById("student-name").textContent="Ahmed Mohamed Hassan"
document.getElementById("department").textContent="Software Engineering."
document.getElementById("semester").textContent="8"

document.body.style.backgroundColor="gray"
    
document.getElementById("university-header").style.color="blue"
document.getElementById("student-name").style.fontSize="28px"
document.getElementById("student-profile").style.backgroundColor="blue"
document.getElementById("status").style.color="green"
let backgroundBTN= document.getElementById("background-btn")

function changeBackground(){
    document.body.style.backgroundColor="green"
}

backgroundBTN.addEventListener('click', changeBackground)


let changeNameBTN= document.getElementById("name-btn")

function changeName(){
    document.getElementById("student-name").textContent="Ahmed Hassan Mohamed"
}

changeNameBTN.addEventListener('click', changeName)



let changeStatusBTN= document.getElementById("status-btn")

function changeStatus(){
    document.getElementById("status").textContent="Pending"
}

changeStatusBTN.addEventListener('click', changeStatus)


let changeDepBTN= document.getElementById("department-btn")

function changeDep(){
    document.getElementById("department").textContent="Computer Science"
}

changeDepBTN.addEventListener('click', changeDep)
