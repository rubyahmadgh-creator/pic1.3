let currentAudio = null;

const fareedVideo = document.getElementById("fareed");
const exitBtn = document.getElementById("exit-btn");

function stopCurrentAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

function playSound(url) {
  stopCurrentAudio();

  // تشغيل الفيديو مع الصوت
  fareedVideo.play();

  currentAudio = new Audio(url);
  currentAudio.addEventListener("ended", () => {
    currentAudio = null;
    fareedVideo.pause();
    fareedVideo.currentTime = 0;
  });
  currentAudio.play();
}

function initHotspots() {
  const hotspots = document.querySelectorAll(".hotspot");
  hotspots.forEach(hotspot => {
    hotspot.addEventListener("click", () => {
      const url = hotspot.getAttribute("data-sound");
      if (url) playSound(url);
    });
    hotspot.addEventListener("touchstart", () => {
      const url = hotspot.getAttribute("data-sound");
      if (url) playSound(url);
    });
  });
}

exitBtn.addEventListener("click", () => {
  stopCurrentAudio();
  fareedVideo.pause();
  fareedVideo.currentTime = 0;
  alert("تم إنهاء اللعبة");
  location.reload(); // إعادة تحميل الصفحة
});

// تفعيل المناطق التفاعلية عند تحميل الصفحة
initHotspots();
