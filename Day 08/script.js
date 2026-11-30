function sendMessage(cb, userName){
    return cb(userName)
}
function theCallBackFunction(userName){
    return `Welcome, ${userName}!`
}
console.log(sendMessage(theCallBackFunction, "Amina"))

function checkTemperature(tempValue, cb){
    return cb(tempValue)
}

function theCallBackFunction(tempValue){
    if (tempValue>30){
        console.log(`${tempValue} is Hot`)
    }else if(tempValue>=15 && tempValue<=30 ){
        console.log(`${tempValue} is Warm`)
    }else {
        console.log(`${tempValue} is Cold`)
    }
}
console.log(checkTemperature(10, theCallBackFunction))
function evaluateAnswer(question, correctAnswer, cb){
    return cb(question, correctAnswer)
}
function theCallBackFunction(question, correctAnswer){
    if (correctAnswer==="10"){
        console.log("Correct")
    }else{
        console.log("Incorrect")
    }
}

console.log(evaluateAnswer("What is 5+5?", "10", theCallBackFunction))
