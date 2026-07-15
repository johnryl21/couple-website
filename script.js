// ================================
// MUSIC SYSTEM
// ================================

const music = document.getElementById("loveMusic");
const musicButton = document.getElementById("musicButton");
const volume = document.getElementById("volumeControl");

let musicPlaying = false;


// autoplay attempt

window.addEventListener("load",()=>{

    music.volume = 0.5;

    music.play()
    .then(()=>{

        musicPlaying = true;
        musicButton.innerHTML="Pause Music";

    })
    .catch(()=>{

        console.log("Autoplay blocked");

    });

});


// user interaction fallback

document.body.addEventListener(
"click",
()=>{

if(!musicPlaying){

music.play();

musicPlaying=true;

musicButton.innerHTML="Pause Music";

}

},
{once:true});



musicButton.onclick=()=>{


if(musicPlaying){

music.pause();

musicButton.innerHTML="Play Music";

musicPlaying=false;

}

else{

music.play();

musicButton.innerHTML="Pause Music";

musicPlaying=true;

}


};



volume.oninput=()=>{

music.volume=volume.value;

};








// ================================
// ANNIVERSARY COUNTDOWN
// ================================


// Change your anniversary date here

const anniversary =
new Date("2027-03-08 00:00:00").getTime();



setInterval(()=>{


let now =
new Date().getTime();


let distance =
anniversary-now;

if(distance<=0){

confetti();

document.querySelector(".hero h1")
.innerHTML=
"Happy Anniversary ❤️";

}

let days =
Math.floor(
distance/(1000*60*60*24)
);



let hours =
Math.floor(
(distance%(1000*60*60*24))
/(1000*60*60)
);



let minutes =
Math.floor(
(distance%(1000*60*60))
/(1000*60)
);



let seconds =
Math.floor(
(distance%(1000*60))
/1000
);



document.getElementById("days").innerHTML=days;

document.getElementById("hours").innerHTML=hours;

document.getElementById("minutes").innerHTML=minutes;

document.getElementById("seconds").innerHTML=seconds;



},1000);










// ================================
// FLOATING HEART PARTICLES
// ================================


function createHeart(){


const heart =
document.createElement("div");


heart.className="heart";


heart.innerHTML="♥";


heart.style.left =
Math.random()*100+"vw";


heart.style.fontSize =
(Math.random()*20+15)+"px";


heart.style.animationDuration =
(Math.random()*5+3)+"s";



document
.getElementById("heart-container")
.appendChild(heart);



setTimeout(()=>{

heart.remove();

},8000);



}



setInterval(createHeart,400);









// ================================
// CUSTOM HEART CURSOR
// ================================


const cursor =
document.createElement("div");


cursor.className="cursor-heart";


cursor.innerHTML="♥";


document.body.appendChild(cursor);



document.addEventListener(
"mousemove",
(e)=>{


cursor.style.left =
e.clientX+"px";


cursor.style.top =
e.clientY+"px";


});









// ================================
// MOUSE GLOW
// ================================


const glow =
document.createElement("div");


glow.className="mouse-glow";


document.body.appendChild(glow);



document.addEventListener(
"mousemove",
(e)=>{


glow.style.left =
e.clientX+"px";


glow.style.top =
e.clientY+"px";


});









// ================================
// PRIVATE MEMORY PASSWORD
// ================================


const correctPassword =
"iloveyou";


document
.getElementById("unlockButton")
.onclick=()=>{


let input =
document
.getElementById("memoryPassword")
.value;



if(input===correctPassword){


document
.getElementById("privateGallery")
.classList
.remove("hidden");


alert(
"Private memories unlocked ❤️"
);

document
.getElementById("privateGallery")
.style.transform=
"scale(1)";

document.body.style.filter=
"brightness(1.2)";



}

else{


alert(
"Wrong password"
);


}


};









// ================================
// NIGHT MODE
// ================================


document
.getElementById("nightMode")
.onclick=()=>{


document.body
.classList
.toggle("night");


};









// ================================
// RAIN MODE
// ================================


let rainActive=false;


document
.getElementById("rainMode")
.onclick=()=>{


rainActive=!rainActive;


if(rainActive){

startRain();

}


else{


document
.querySelectorAll(".raindrop")
.forEach(
(drop)=>drop.remove()
);


}



};




function startRain(){


for(let i=0;i<100;i++){


let rain =
document.createElement("div");


rain.className="raindrop";


rain.style.left =
Math.random()*100+"vw";


rain.style.animationDuration =
(Math.random()*1+0.5)+"s";


document.body.appendChild(rain);



}


}









// ================================
// CONFETTI
// ================================


function confetti(){


for(let i=0;i<150;i++){


let piece =
document.createElement("div");


piece.innerHTML="♥";


piece.style.position="fixed";


piece.style.left =
Math.random()*100+"vw";


piece.style.top="-20px";


piece.style.fontSize="20px";


piece.style.color="pink";


piece.style.animation=
"fall 4s linear";


document
.getElementById("confetti-container")
.appendChild(piece);



setTimeout(()=>{

piece.remove();

},4000);



}


}



const today =
new Date();


if(
today.getMonth()==11 &&
today.getDate()==25
){

confetti();

}









// ================================
// INSTAGRAM STYLE STORY VIEWER
// ================================


const storyImages =
document.querySelectorAll(".story-image");


let currentStory=0;


const storyList=[];


storyImages.forEach(img=>{

storyList.push(img.src);


});



function openStory(index){


currentStory=index;



let modal =
document.createElement("div");


modal.className="story-modal";


modal.innerHTML=

`

<div class="story-progress">

<span></span>

</div>


<img src="${storyList[index]}">


`;



document.body.appendChild(modal);



let progress =
modal.querySelector("span");



let width=0;


let timer=setInterval(()=>{


width+=2;


progress.style.width=
width+"%";



if(width>=100){


clearInterval(timer);


nextStory(modal);


}



},100);



modal.onclick=()=>{


clearInterval(timer);


nextStory(modal);


};



}




function nextStory(modal){


modal.remove();


currentStory++;


if(currentStory>=storyList.length){

currentStory=0;

}


openStory(currentStory);


}




storyImages.forEach(
(img,index)=>{


img.onclick=()=>{

openStory(index);

};


});

// ================================
// AUTO SLIDESHOW
// ================================


let slideIndex=0;


const galleryImages =
document.querySelectorAll(".gallery img");


setInterval(()=>{


galleryImages.forEach(img=>{

img.style.opacity="0.5";

});



if(galleryImages.length){


galleryImages[slideIndex]
.style.opacity="1";


slideIndex++;


if(slideIndex>=galleryImages.length){

slideIndex=0;

}


}



},3000);









// ================================
// SCROLL ANIMATION
// ================================


const sections =
document.querySelectorAll("section");



window.addEventListener(
"scroll",
()=>{


sections.forEach(section=>{


let position =
section
.getBoundingClientRect()
.top;



if(position <
window.innerHeight-100){


section.style.animation=
"fadeIn 1s forwards";


}



});


});









// ================================
// WEATHER API
// ================================


navigator.geolocation
.getCurrentPosition(
(position)=>{


let lat =
position.coords.latitude;


let lon =
position.coords.longitude;



let api =
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;



fetch(api)

.then(res=>res.json())

.then(data=>{


document
.getElementById("weatherInfo")
.innerHTML=
`
Temperature:
${data.current_weather.temperature}°C
<br>
Wind:
${data.current_weather.windspeed} km/h
`;



});


},

()=>{


document
.getElementById("weatherInfo")
.innerHTML=
"Location permission denied";


}

);










// ================================
// CONFETTI ANIMATION CSS
// ================================


const style =
document.createElement("style");


style.innerHTML=`

@keyframes fall{

from{

transform:
translateY(0)
rotate(0);

}


to{

transform:
translateY(100vh)
rotate(360deg);

}

}

`;


document.head.appendChild(style);