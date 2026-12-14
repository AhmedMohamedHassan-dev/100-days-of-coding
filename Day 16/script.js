// const body= document.querySelector('body')

// function creatBtn(text){
//     const button= document.createElement('button')
//     button.textContent=text
//     // button.style.backgroundColor=bakcColor
// }
// body.appendChild(creatBtn)
// creatBtn("Guji Halkan")

// function creatBtn(text){
//     const button= document.getElementById('btn')
//     button.textContent=text
//     button.style.backgroundColor="Red"
//     button.style.borderRadius="6px"
//     button.style.padding="10px"
//     button.style.cursor="pointer"
//     button.style.border="none"
// }
// creatBtn("Guji Halkan")


// function changeQue(suaasha){
//     const question=document.getElementById('question')
//     question.textContent=suaasha
// }
// changeQue("What is your age?")

const joke= {
    setup:"What is your name?",
    delivery:"Ahmed"
}

/* <div class="joke-card">
  <p class="joke-setup">Why did the programmer jump on the table ? < /p></p>
  <p class="joke-delivery">Because debug was on his screen.</p>
</div> */


function displayJoke(kaftan){
const main= document.getElementById("card-joke")

    const mainDiv= document.createElement("div")
    mainDiv.className="joke-card"
    

    const setup=document.createElement("p")
    setup.className="joke-setup"
    setup.textContent= kaftan.setup

    const delivery= document.createElement('p')
    delivery.className="joke-delivery"
    delivery.textContent=kaftan.delivery

    main.append(mainDiv)
    mainDiv.append(setup)
    setup.append(delivery)

    return main
}

displayJoke(joke)