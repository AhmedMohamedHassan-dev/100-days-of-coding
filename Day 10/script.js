const paragraph= document.getElementById("paragraph")
const addingBtn= document.getElementById("add-btn")
const removeBTN= document.getElementById("remove-btn")
const toggleBTN= document.getElementById("toggle")

addingBtn.addEventListener('click', function(){
    paragraph.classList.add('highlight')
});

removeBTN.addEventListener('click', function(){
    paragraph.classList.remove('highlight')
});

toggleBTN.addEventListener('click', function(){
    paragraph.classList.toggle('hidden')
});

 

const parag= document.getElementById("p2")
const btn= document.getElementById("btnOfP2")


btn.addEventListener('click', function(){
    parag.classList.add('paragStyle')
})

btn.addEventListener('click', function(){
    btn.classList.add('btnStyle')
})