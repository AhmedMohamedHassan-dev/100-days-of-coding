const reve= document.getElementById("container")
reve.append("Baidoa"," ","Ethiopia", " ","Keyna")

const newEle=document.createElement("Faarah")
newEle.textContent=" Arabic"

reve.appendChild(newEle)

const newP= document.createElement('P')

newP.textContent="Daawudey"
const body=document.querySelector('body')
body.appendChild(newP)

const temporaryEle= document.createElement('h3')
temporaryEle.textContent="Hi welcome my web"
reve.appendChild(temporaryEle)

reve.removeChild(temporaryEle)

const salaahudinEle= document.createElement('div')
salaahudinEle.setAttribute('id', 'sal')
salaahudinEle.dataset.firstOne="koow"
salaahudinEle.dataset.secondOne="Lamaad"
salaahudinEle.dataset.thirdOne="Seddexaad"

// salaahudinEle.setAttribute('class', 'baydhabo')
salaahudinEle.textContent="This is the best school"
body.appendChild(salaahudinEle)

console.log(salaahudinEle.dataset)

salaahudinEle.classList.add('hudur')
salaahudinEle.classList.remove('hudur')


const newButt= document.createElement('button')
newButt.textContent="Guji Halkan"
body.appendChild(newButt)

newButt.addEventListener('click', function(){
    body.style.backgroundColor="lightBlue"
})

