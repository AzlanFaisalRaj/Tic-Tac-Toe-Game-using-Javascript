let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let msgContainer = document.querySelector(".msg-container");
let newBtn = document.querySelector("#newBtn");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

let winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
       if(turnO){
           box.innerText = "O";
           turnO = false;
       }
         else{
              box.innerText = "X";
              turnO = true;
         }
         box.disabled = true;
         count++;

         checkWin();
    });
})

const showWinner = (winner) => {
    msg.innerText = `Caongratulations! ${winner} is the winner`;
    msgContainer.classList.remove("hide");
    boxes.forEach((box) => box.disabled = true);
}

const showDraw = () =>{
    msg.innerText = "The game is Draw!";
    msgContainer.classList.remove("hide");
    boxes.forEach((box) => box.disabled = true);
}

const checkWin = () => {
    for(let condition of winConditions){
        let pos1 = boxes[condition[0]].innerText;
        let pos2 = boxes[condition[1]].innerText;
        let pos3 = boxes[condition[2]].innerText;
        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
              showWinner(pos1);
            }
        }
    }
    if(count === 9){
        showDraw();
    }
}

resetBtn.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    msgContainer.classList.add("hide");
    count = 0;
});

newBtn.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    msgContainer.classList.add("hide");
    count = 0;
});

