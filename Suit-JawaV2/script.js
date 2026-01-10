// DOM
const textComp = document.querySelector(".comp p:nth-child(1)");
const pilihan = document.querySelectorAll(".player [name=pil]");
const hasilContainer = document.querySelector(".result-container");
const pHasil = document.querySelector(".result p");
const tombolLagi = document.querySelector(".again");

// COMP SIDE
function getPilihanComputer() {
  const comp = Math.random();
  if (comp < 0.34) return "gajah";
  if (comp > 0.33 && comp < 0.67) return "orang";
  return "semut";
}

function getHasil(comp, player) {
  if (player == comp) return "SERI";
  if (player == "gajah") return comp == "orang" ? "MENANG" : "KALAH";
  if (player == "orang") return comp == "semut" ? "MENANG" : "KALAH";
  if (player == "semut") return comp == "gajah" ? "MENANG" : "KALAH";
}

// ANIMASI
function putar() {
  const gambar = ["gajah", "orang", "semut"];
  let i = 0;
  const waktuMulai = new Date().getTime();
  
  textComp.style.textTransform = "uppercase"; 

  const interval = setInterval(function () {
    if (new Date().getTime() - waktuMulai > 1000) {
      clearInterval(interval);
      return;
    }
    textComp.innerHTML = gambar[i++];
    if (i == gambar.length) i = 0;
  }, 100);
}

// EVENT
pilihan.forEach(function (pil) {
  pil.addEventListener("click", function () {
    const pilihanKomputer = getPilihanComputer();
    const pilihanPlayer = pil.className;
    const hasil = getHasil(pilihanKomputer, pilihanPlayer);

    putar();

    setTimeout(function () {
      textComp.innerHTML = pilihanKomputer;
      hasilContainer.classList.remove("none");
      pHasil.innerHTML = `KAMU ${hasil}`;
    }, 1100);
  });
});

tombolLagi.addEventListener("click", function () {
  hasilContainer.classList.add("none");
  pHasil.innerHTML = "";
  textComp.innerHTML = "PLAY";
});