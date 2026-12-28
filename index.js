const name=prompt("Enter your name");
let luckyNum=[12,19,9,7,2,1,0];
let userNum=Math.floor(Math.random()*13);
console.log("Gambler name:",name.toUpperCase());
console.log("lucky num:", userNum); 
if(userNum===luckyNum[0]){
    console.log("you won 100 rupees" );
}
else if(userNum===luckyNum[1]){
    console.log("you won 200 rupees" );
}
else if(userNum===luckyNum[2]){
    console.log("you won 300 rupees" );
}
else if(userNum===luckyNum[3]){
    console.log("you won 400 rupees" );
}
else if(userNum===luckyNum[4]){
    console.log("you won 500 rupees" );
}
else if(userNum===luckyNum[5]){
    console.log("you won 600 rupees" );
}
else
    console.log("sorry you lost the game");
