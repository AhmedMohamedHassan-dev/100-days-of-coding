// const body= document.querySelector('body')

// const div= document.createElement('div')

// body.append(div)

// div.innerText="Somlia"



// const ul=document.createElement('ul')
// const li= document.createElement('li')
// body.append(ul)

// const div= document.querySelector('div')
// div.innerHTML="<i>Ahmed Hassan</i>"
// console.log(div)
// const body=document.body
// const div= document.querySelector('div')
const span= document.getElementById('hi')

// span.remove()

console.log(span.setAttribute('id', 'faarah'))
// const newID=document.getElementById('faarah')
// newID.remove()
span.removeAttribute('style')

const dataIn= document.getElementById('dataIN')
console.log(dataIn.dataset)


const containerOf= document.getElementById('container')
console.log(containerOf.firstElementChild)

const newDiv= document.createElement('div')
newDiv.innerHTML="<h5>Big Coutreis</h5><ul> <li>Somalia</li> <li>Somalia</li> </ul>"

document.body.append(newDiv)

newDiv.id= "bay"

let bay=document.getElementById('bay')
bay.style.backgroundColor="red"

// console.log(newDiv)