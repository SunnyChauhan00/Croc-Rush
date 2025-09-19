 let score = 0;
 let cross = true;
 let gameOverFlag = false;

 audio = new Audio('backgroundmusic.mp3');
 audiogo = new Audio('gameover.mp3');

//  setTimeout(() =>{
//      audio.play();
//  },1000);
audio.loop = true;  // 🔥 Background music will repeat automatically
// Play when first key is pressed (user interaction required)
document.addEventListener("keydown", () => {
    if (!gameOverFlag && audio.paused) {
        audio.play();
    }
});

document.onkeydown = function(e)
{
    if (gameOverFlag) return;   // yha return ka matlab hai ki agar key press hone pr gameoverflag hua toh return(aage ka code mtt chalao)

    console.log("key code is:", e.keyCode)

if ( e.keyCode == 38){
    // hero = document.querySelecterByClass('hero');
    let hero = document.querySelector('.hero');
    
    hero.classList.add('animateHero');
    setTimeout(() =>{
        hero.classList.remove('animateHero')
    },2000);
}

if(e.keyCode == 39){
    let hero = document.querySelector('.hero');
    heroX =  parseInt(window.getComputedStyle(hero, null).getPropertyValue('left'));
    hero.style.left = heroX + 112 + "px";
    hero.classList.remove('mirror');
}
if(e.keyCode == 37){
    let hero = document.querySelector('.hero');
    heroX =  parseInt(window.getComputedStyle(hero, null).getPropertyValue('left'));
    hero.style.left = (heroX - 112) + "px";
    hero.classList.add('mirror');

  }
}


setInterval(() => {
     hero = document.querySelector('.hero');
     gameOver = document.querySelector('.game-over');
     obstacle = document.querySelector('.obstacle');
     //hx = hero ki x value    ox = obstacle ki x value
     hx = parseInt(window.getComputedStyle(hero, null).getPropertyValue('left'));  //hero ki left ki value
     hy = parseInt(window.getComputedStyle(hero, null).getPropertyValue('top'));

     ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'));
     oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('top'));
     
     //hx - ox → dono ke beech ka difference nikalta hai (position ka gap)
     //Agar hero left side hai aur obstacle right side → result negative ho sakta hai.
     //Math.abs(...) → absolute value leta hai → matlab negative ko positive bana deta hai.
     offsetX = Math.abs(hx - ox)
     offsetY = Math.abs(hy - oy)
     //ye code hai takrane ka
     if(offsetX < 93 && offsetY < 52){
        //  gameOver.innerHTML = "Game Over - Reload to Play Again"
         gameOver.style.visibility = "visible"; 
         obstacle.classList.remove('obstacleAni');
         hero.classList.add('rotateHero');
         gameOverFlag = true;
         setTimeout(() => {
             audiogo.play();
         });
         audio.pause();
        }
        else if(offsetX < 145 && cross  && hx > ox){  // na takrane ka
            score+=1;
            
            updateScore(score);
            cross = false; 
            // 1s k baad cross true hojayega.
            setTimeout(()=>{
                cross = true;
            },1000);
             
            //score badne pr speed tez hoti jaye.
            //1. setTimeout(..., 500)
            //→ 500 milliseconds (aadha second) ke baad niche wala code chalega.
            //2. aniDur = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
            // → obstacle element ki CSS se uski animation-duration (kitne seconds ki hai) nikalta hai, aur usko number mein convert karta hai.

            //3. newDur = aniDur - 0.1;
            // → jo duration mili thi usme se 0.1 second kam kar deta hai.

            //4. obstacle.style.animationDuration = newDur + 's';
            // → fir obstacle ki animation duration ko update karke nayi value set kar deta hai (jaise 3s se 2.9s).
        setTimeout(() => {  // agr settimeout mein nhi daalta toh yhi kaam 500ms phle hogya hota.
            aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
            newDur = aniDur - 0.1;
            obstacle.style.animationDuration = newDur + 's';
            console.log("new animation duration",newDur);
    },500);
     }
},10);

function updateScore(score){
//    scoreCon.innerHTML = "Your Score" + score
  document.querySelector('.scoreCon').innerHTML = "Your Score:" + score;
}