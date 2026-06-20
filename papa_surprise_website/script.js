function startSurprise() {
  const music = document.getElementById("bgMusic");

  music.currentTime = 26;

  music.play()
    .then(() => {
      console.log("Song started");
    })
    .catch((error) => {
      alert("Please click once more to play the song ❤️");
      console.log(error);
    });

  document.getElementById("memories").scrollIntoView({
    behavior: "smooth"
  });
}