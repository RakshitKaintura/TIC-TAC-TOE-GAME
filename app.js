let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn = true;

const winPatterns = [[0,1,2], [0,3,6], [0,4,8], [1,4,7], [2,5,8], [2,4,6], [3,4,5], [6,7,8]];
let count = 0;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turn) {
            box.innerText = "O";
            box.style.color = "#FFFFFF";
            turn = false;
        } else {
            box.innerText = "X";
            box.style.color = "#FF0000";
            turn = true;
        }
        count++;
        box.disabled = true;
        
        let winner = checkWinner();
        
        // Check for draw only if there's no winner
        if(!winner && count === 9) {
            showDraw();
        }
    });
});

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("Winner");
                showWinner(pos1Val);
                return true; // Return true when winner is found
            }
        }
    }
    return false; // No winner found
}

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;  
    }
}

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";  
        box.style.color = "";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const resetGame = () => {
    turn = true;
    count = 0; // Reset count
    enableBoxes();
    msgContainer.classList.add("hide");
}

newGameBtn.addEventListener("click", resetGame);
reset_btn.addEventListener("click", resetGame);