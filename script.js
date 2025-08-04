let button = document.querySelector('button')
let firstDice = document.querySelector('#dice-one')
let secondDice = document.querySelector('#dice-two')
let result = document.querySelector('h2')


const diceIcons = ["", "fa-solid fa-dice-one", "fa-solid fa-dice-two", "fa-solid fa-dice-three", "fa-solid fa-dice-four", "fa-solid fa-dice-five", "fa-solid fa-dice-six"]


const rollDice = () => {
    return Math.floor(Math.random() * 6 + 1)
}



const handleClick = () => {

    let diceOne = rollDice()
    let diceTwo = rollDice()
    let diceSum = diceOne + diceTwo

    firstDice.style.transform = "rotate(-300deg)"
    secondDice.style.transform = "rotate(-300deg)"



    setTimeout(() => {
      
        firstDice.className = diceIcons[diceOne]
        secondDice.className = diceIcons[diceTwo]
        firstDice.style.transform = "rotate(0deg)"
        secondDice.style.transform = "rotate(0deg)"
    }, 300)



    result.innerText = "Result : " + diceSum

    if (diceSum === 2 || diceSum === 6 || diceSum === 12) {
        button.style.backgroundColor = "#005B41"
        button.innerText = "  🏆 Winner 🏅"
    } else if (diceSum === 3 || diceSum === 5 || diceSum === 10) {
        button.style.backgroundColor = "#BE3144"
        button.innerText = " 😞 Loser 👎"
    } else {
        button.style.backgroundColor = "#4477CE"
        button.innerText = " 🎲 Roll Again 🔄"
    }


}


button.addEventListener("click", handleClick)