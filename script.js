let userScore = 0;
let compScore = 0;  

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorepara  = document.querySelector("#user-score");
const compScorepara  = document.querySelector("#comp-score");


const genCompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}

const drawGame = () =>{
    msg.innerText = "Game was draw play again.";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin , userchoice , compchoice ) => {
    if(userWin){
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";  
    }else {
        compScore++;
        compScorepara.innerText = compScore; 
        msg.innerText = `You Lose! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userchoice)=> {
    const compchoice = genCompchoice();

    if(userchoice === compchoice){
        drawGame();
    } else {
        let userWin = true;
        if(userchoice === "rock"){
            userWin = compchoice === "paper"? false: true;
        }else if(userchoice === "paper"){
            userWin = compchoice === "scissors" ? false : true;
        }else{
            userWin = compchoice === "rock" ? false: true;
        }
        showWinner(userWin,userchoice,compchoice);
    }
} ;

choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click",() =>{
        const userchoice = choice.getAttribute("id");
        console.log("choice was clicked", userchoice);
        playGame(userchoice);
    })
});