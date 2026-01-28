console.log("welcome to spotify")

let songIndex=0;
let audioElement = new Audio("songs/doremon.mp3");
let masterPlay=document.getElementById('masterPlay');
let myProgressBar=document.getElementById("myProgressBar");
let gif=document.getElementById("gif");
let songItems=Array.from(document.getElementsByClassName('songItem'));

let songs=[
        {songName:"guy", filePath:"songs/Guy.m3", coverPath:"cover1.jpg"},
        {songName:"aria", filePath:"songs/Aria.m3", coverPath:"cover1.jpg"},
        {songName:"jenny", filePath:"songs/Jenny.m3", coverPath:"cover1.jpg"},
        {songName:"doremon", filePath:"songs/doremon.mp3", coverPath:"cover1.jpg"},
        {songName:"guy", filePath:"songs/Guy.m3", coverPath:"cover1.jpg"},
        {songName:"aria", filePath:"songs/Aria.m3", coverPath:"cover1.jpg"},
        {songName:"jenny", filePath:"songs/Jenny.m3", coverPath:"cover1.jpg"}
]

songItems.forEach((element,i)=>{
   console.log(element,i);
   element.getElementsByTagName("img")[0].src=songs[i].coverPath;
   element.getElementsByClassName("songName")[0].innerHTML=songs[i].songName;
   
})

//audioElement.play();

//play/pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity=1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity=0;
    }
})

audioElement.addEventListener('timeupdate',()=>{
    console.log("timeupdate");
    //upadate seekbar
    progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
    //console.log(progress);
    myProgressBar.value=progress;
})

myProgressBar.addEventListener("change",()=>{
    audioElement.currentTime=myProgressBar.value*audioElement.duration/100;
})

const makeAllPlays=()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.target.classList.remove('fa-pause-circle');
        element.target.classList.add('fa-play-circle');
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click',(element)=>{
        makeAllPlays();
        element.target.classList.remove('fa-play-circle');
        element.target.classList.add('fa-pause-circle');

    })
})

