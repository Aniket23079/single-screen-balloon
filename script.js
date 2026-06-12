const POP_BURSTS = ["💥", "✨", "🌟", "💫", "⚡"];

let bScore = 0;
let bPopped = 0;
let bTotal = 0;

function initBalloons() {
  bScore = 0;
  bPopped = 0;

  document.getElementById("b-score").textContent = "0";
  document.getElementById("b-win").classList.add("hidden");

  document.getElementById("confettiWrap").innerHTML = "";

  const stage = document.getElementById("balloonStage");

  stage.querySelectorAll(".balloon").forEach((balloon) => {
    balloon.remove();
  });

  const positions = [
    { left: "12%", bottom: "20px" },
    { left: "42%", bottom: "40px" },
    { left: "72%", bottom: "15px" },
    { left: "20%", bottom: "120px" },
    { left: "60%", bottom: "110px" },
    { left: "40%", bottom: "180px" },
  ];

  bTotal = positions.length;

  positions.forEach((pos, index) => {
    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left = pos.left;
    balloon.style.bottom = pos.bottom;
    balloon.style.fontSize = 56 + Math.random() * 12 + "px";

    balloon.textContent = "🎈";

    balloon.style.filter = `hue-rotate(${index * 60}deg)`;

    balloon.onclick = () => popBalloon(balloon);

    stage.appendChild(balloon);
  });
}

function popBalloon(balloon) {
  if (balloon.dataset.popped) return;

  balloon.dataset.popped = "1";

  bPopped++;
  bScore++;

  document.getElementById("b-score").textContent = bScore;

  balloon.style.transition = "transform .25s, opacity .25s";
  balloon.style.transform = "scale(0)";
  balloon.style.opacity = "0";

  const stage = document.getElementById("balloonStage");

  const burst = document.createElement("div");

  burst.className = "pop-burst";
  burst.textContent = POP_BURSTS[bPopped % POP_BURSTS.length];

  const stageRect = stage.getBoundingClientRect();
  const balloonRect = balloon.getBoundingClientRect();

  burst.style.left =
    balloonRect.left - stageRect.left + balloonRect.width / 2 - 20 + "px";

  burst.style.top =
    balloonRect.top - stageRect.top + balloonRect.height / 2 - 20 + "px";

  stage.appendChild(burst);

  setTimeout(() => burst.remove(), 700);

  playPop();

  setTimeout(() => balloon.remove(), 280);

  if (bPopped >= bTotal) {
    setTimeout(() => {
      document.getElementById("b-win").classList.remove("hidden");

      spawnConfetti();
    }, 400);
  }
}

function resetBalloons() {
  initBalloons();
}

function spawnConfetti() {
  const wrap = document.getElementById("confettiWrap");

  wrap.innerHTML = "";

  const colors = [
    "#f5c842",
    "#4caf7d",
    "#ff4757",
    "#55aaff",
    "#ff6b81",
    "#eccc68",
    "#ff00ff",
    "#00ffff",
    "#ff8800",
    "#00ff88",
    "#ffffff",
  ];

  for (let i = 0; i < 150; i++) {
    const conf = document.createElement("div");

    conf.className = "conf";

    conf.style.left = Math.random() * 100 + "%";
    conf.style.background = colors[i % colors.length];

    conf.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";

    conf.style.animationDuration = 2 + Math.random() * 3 + "s";

    conf.style.animationDelay = Math.random() * 0.5 + "s";

    wrap.appendChild(conf);
  }

  setTimeout(() => {
    wrap.innerHTML = "";
  }, 7000);
}

function playPop() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();

    const buffer = ac.createBuffer(1, ac.sampleRate * 0.1, ac.sampleRate);

    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
    }

    const source = ac.createBufferSource();
    source.buffer = buffer;

    const gain = ac.createGain();
    gain.gain.value = 0.6;

    source.connect(gain);
    gain.connect(ac.destination);

    source.start();
  } catch (err) {}
}

initBalloons();
