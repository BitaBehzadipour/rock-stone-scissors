'use strict';
const cpuimage=document.querySelectorAll('.img');
const userpoint=document.querySelector('.user-point');
const cpupoint=document.querySelector('.cpu-point');
const button=document.querySelector('.button');
const winner=document.querySelector('.winner');

let images=document.querySelectorAll('.img-items');
images.forEach(function(img,i){
img.addEventListener('click',function(){
   images.forEach(function(otherimage){
      if(otherimage!=img){
         otherimage.classList.add('hidden');
      }
   })
   cpuimage.forEach(cpuimg=>cpuimg.classList.add('hidden'));
   const randomcpu=Math.floor((Math.random()*10)/4);
   cpuimage[randomcpu].classList.remove('hidden');
   gamelogic(i,randomcpu);
})
})
button.addEventListener('click',function(){
for (const im of images){
im.classList.remove('hidden');}
for(const cpuimg of cpuimage){
   cpuimg.classList.add('hidden');
}
document.body.style.backgroundColor='#2196F3';
   winner.textContent='winner?!';
})
function gamelogic(user,cpu){
if(user!=cpu){
   if(user==0){
      if(cpu==1){
         console.log('user is win');
         userpoint.textContent=Number(userpoint.textContent)+1;
         checkgameover();
      }
      else{
         console.log('cpu is win');
         cpupoint.textContent=Number(cpupoint.textContent)+1;
         checkgameover();
      }
   }
   if(user==1){
      if(cpu==0){
         console.log('cpu win');
         cpupoint.textContent=Number(cpupoint.textContent)+1;
         checkgameover();
      }
      else{
         console.log('user win')
         userpoint.textContent=Number(userpoint.textContent)+1;
         checkgameover();
      }
   }
   if(user==2){
      if(cpu==0){
         console.log('user win');
         userpoint.textContent=Number(userpoint.textContent)+1;
         checkgameover();
      }
   else{
      console.log('cpu win');
      cpupoint.textContent=Number(cpupoint.textContent)+1;
      checkgameover();
   }
   }
}
}

function checkgameover(){
   if(userpoint.textContent==5){
      showfinaleffect('user');
      endgame();
      winner.textContent='Champion! You Beat The CPU!🎉🏆';
   }
   if(cpupoint.textContent==5){
      showfinaleffect('cpu');
      endgame();
      winner.textContent='CPU Wins! Better Luck Next Time 🤖 ';
   }
}

function showfinaleffect(winner){
if(winner=='user'){
   document.body.style.backgroundColor='#4CAF50';
   button.addEventListener('click',function(){
      userpoint.textContent=0;
      cpupoint.textContent=0;
   })
}
else if(winner=='cpu'){
   document.body.style.backgroundColor= '#f44336';
   button.addEventListener('click',function(){
      userpoint.textContent=0;
      cpupoint.textContent=0;
   })
}
else{
   document.body.style.backgroundColor='#9e9e9e';
}
}

function endgame(){
   images.forEach(img=>img.style.pointerEvents ='none');
}

setTimeout(() => {
   
}, 4000);
