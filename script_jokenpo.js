const result = document.querySelector('.result')    
const humanScore = document.getElementById('score')
const machineScore = document.getElementById('computer-score')

let humanScoreNumber = 0
let machineScoreNumber = 0



const playHuman =(humanChoice)=>{console.log(humanChoice)

    playTheGame(humanChoice, playMachine() )
}

const playMachine =()=>{
    const Choices = ['rock' , 'paper' , 'scissors']

    const randomNumber = Math.floor(Math.random() * 3);

    return Choices[randomNumber]
}

const playTheGame = (human , machine) => {
    
    console.log('human: ' + human)
    console.log('machine: ' + machine)

    if(human === machine){
         result.innerHTML = "Empate!"
    
    }
    else if((human === 'rock' && machine === 'scissors') || (human === 'paper' && machine === 'rock') || (human === 'scissors' && machine === 'paper')){
        
        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
        result.innerHTML = "Humano ganhou!"
     
    }
    else{
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "Máquina ganhou!"
    }


}
