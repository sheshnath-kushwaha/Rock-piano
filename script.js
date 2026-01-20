 const pianoKeys= document.querySelectorAll(".piano-keys .key");
 let allkeys=[];
  audio=new Audio(" e.wav");

 const playTune =(key) =>{
    audio.src=`${key}.wav`;
   audio.play();

   const clickedkey =document.querySelector(`[data-key="${key}"]`);
   clickedkey.classList.add("active")
   setTimeout(()=>{
      clickedkey.classList.remove("active");

   },150)
 }

 pianoKeys.forEach(key=>{
   allkeys.push(key.dataset.key)
  key.addEventListener("click",() => playTune(key.dataset.key))
 });

 const pressedkey =(e)=>{
   //  playTune(e.key);
   if(allkeys.includes()) playTune(e.key);
 }
 document.addEventListener("keydown",pressedkey)