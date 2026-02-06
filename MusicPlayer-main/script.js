var arr = [
  {
    songName: "Pehle Bhi mai",
    url: "./songs/Pehle.mp3",
    img: "./images/animal.jpg",
    time: "4:10",
  },
  {
    songName: "Ram siya ram",
    url: "./songs/ram.mp3",
    img: "./images/ram.jpg",
    time: "3:40",
  },
  {
    songName: "Tare zaami pe",
    url: "./songs/tare.mp3",
    img: "./images/tare.jpg",
    time: "3:10",
  },
  {
    songName: "Tum mere ho",
    url: "./songs/tum.mp3",
    img: "./images/tum.jpg",
    time: "2:10",
  },
];

var allSongs = document.querySelector("#all-songs");
var poster = document.querySelector("#left");
var play = document.querySelector("#play");
var backword = document.querySelector("#backword");
var forword = document.querySelector("#forword");
// console.log(play, backword, forword);

var audio = new Audio();
var salectedSong = 0;
function mainFunction() {
  var clutter = "";
  arr.forEach((val, idex) => {
    clutter += ` <div class="songs-card" id=${idex}>
            <div id="part1">
              <img
                src=${val.img}
                alt=""
              />
              <h2>${val.songName}</h2>
            </div>
            <h6>${val.time}</h6>
          </div>`;
  });
  allSongs.innerHTML = clutter;
  audio.src = arr[salectedSong].url;
  poster.style.backgroundImage = `url(${arr[salectedSong].img})`;
}
mainFunction();

allSongs.addEventListener("click", (dets) => {
  salectedSong = dets.target.id;
  play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
  mainFunction();
  audio.play();
  flage = 1;
});
var flage = 0;
play.addEventListener("click", () => {
  if (flage == 0) {
    play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
    mainFunction();
    audio.play();
    flage = 1;
  } else {
    play.innerHTML = `<i class="ri-play-mini-fill"></i>`;
    mainFunction();
    audio.pause();
    flage = 0;
  }
});

forword.addEventListener("click", () => {
  if (salectedSong < arr.length - 1) {
    salectedSong++;
    mainFunction();
    audio.play();
  } else {
    forword.style.opacity = 0.4;
  }
});
backword.addEventListener("click", () => {
  if (salectedSong > 0) {
    salectedSong--;
    mainFunction();
    audio.play();
  } else {
    backword.style.opacity = 0.4;
  }
});
