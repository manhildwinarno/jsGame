// CYAN
const cyan = document.getElementById("btn-cyan");

cyan.addEventListener("mouseenter", function() {
  document.body.classList.toggle("cyan");
});

cyan.addEventListener("mouseleave", function() {
  document.body.classList.toggle("cyan");
})


// RANDOM COLOR
const randomBtn = document.createElement("button");
  randomBtn.setAttribute("type", "button");
  randomBtn.classList.add("btn");
  randomBtn.classList.add("random");
const btnText = document.createTextNode("Color Randomizer");
randomBtn.appendChild(btnText);
cyan.after(randomBtn);

randomBtn.addEventListener("mouseenter", function() {
  const r = Math.round(Math.random() * 255 + 1);
  const g = Math.round(Math.random() * 255 + 1);
  const b = Math.round(Math.random() * 255 + 1);
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
});

randomBtn.addEventListener("mouseleave", function() {
  document.body.style.backgroundColor = "";
});


// RANDOM GRADIENT COLOR
const randomGradientBtn = document.createElement("button");
  randomGradientBtn.setAttribute("type", "button");
  randomGradientBtn.classList.add("btn");
  randomGradientBtn.classList.add("randomGradient");
const randomGradientText = document.createTextNode("Gradient Color Randomizer");

randomGradientBtn.appendChild(randomGradientText);
randomBtn.after(randomGradientBtn);

randomGradientBtn.addEventListener("mouseenter", function() {
  const r1 = Math.round(Math.random()* 255 + 1);
  const g1 = Math.round(Math.random()* 255 + 1);
  const b1 = Math.round(Math.random()* 255 + 1);

  const r2 = Math.round(Math.random()* 255 + 1);
  const g2 = Math.round(Math.random()* 255 + 1);
  const b2 = Math.round(Math.random()* 255 + 1);
  document.body.style.background = `linear-gradient(120deg, rgb(${r1},${g1},${b1}), rgb(${r2},${g2},${b2}))`;
});

randomGradientBtn.addEventListener("mouseleave", function() {
  document.body.style.background = "";
});



// SLIDER
// Slider Merah
const sMerah = document.querySelector("input[name=sMerah]");
sMerah.addEventListener("input", function() {
  //  .value untuk mengambil nilai yang ada di tag input
  const r = sMerah.value;
  const g = sHijau.value;
  const b = sBiru.value;
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`
});

// Slider Hijau
const sHijau = document.querySelector("input[name=sHijau]")
sHijau.addEventListener("input", function() {
  //  Mengambil nilai yang ada di tag input dengan tag .value
  const r = sMerah.value;
  const g = sHijau.value;
  const b = sBiru.value;
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
});

// Slider Biru
const sBiru = document.querySelector("input[name=sBiru]");
sBiru.addEventListener("input", function() {
  const r = sMerah.value;
  const g = sHijau.value;
  const b = sBiru.value;
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`
});


document.body.addEventListener("mousemove", function(e) {
  // Posisi sebuah mouse
  // console.log(e.clientX)
  // Ukuran Browser, yang mana ini adalah window dan dia tidak ada di dalam document
  const xPos = Math.round((e.clientX / window.innerWidth) * 255);
  const yPos = Math.round((e.clientX / window.innerHeight) * 255);

  document.body.style.backgroundColor = `rgb(${xPos}, ${yPos}, 100)`
});