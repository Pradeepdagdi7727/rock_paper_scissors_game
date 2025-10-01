let usercount = 0;
let comcount = 0;
let choices = document.querySelectorAll(".choice");
const computerchoice =()=>{
    const ar = ["rock","paper","scissors"];
    let ran = Math.floor(Math.random()*3);
    let genstr = ar[ran];
   return genstr;
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userid = choice.getAttribute("id");
        //console.log(userid);
        playgame(userid);
    })
})
let userscore = document.getElementById("user-score");
let computerscore = document.getElementById("comp-score");


const playgame=(userid)=>{
    let x = computerchoice();
    if(userid ==="rock" && x ==="scissors"){
       let y =  usercount++;
        userscore.innerText = y;

    }
   else if(userid ==="scissors" && x ==="paper"){
       usercount++;
        userscore.innerText = usercount;
    }
    else if(userid ==="paper" && x ==="rock"){
        usercount++;
       userscore.innerText = usercount;
    }
    else{
        comcount++;
        computerscore.innerText = comcount;
    }
}
