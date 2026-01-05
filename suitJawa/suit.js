let play = true

while (play) {
  // Player Side
  let p = prompt("Ayo suit!! \nPilih: (orang, gajah, semut)");
  
  // Computer Side
  let comp = Math.random();
  
  if (comp < 0.34) {
    comp = "orang";
  } else if (comp >= 0.34 && comp < 0.67) {
    comp = "gajah";
  } else {
    comp = "semut";
  }
  
  // Rules
  hasil = "";
  if (p == comp) {
    hasil = "SERI";
  
  } else if (p == "orang") {
    hasil = comp == "semut" ? "MENANG" : "KALAH";
  
  } else if (p == "gajah") {
    hasil = comp == "orang" ? "MENANG" : "KALAH";
  
  } else if (p == "semut") {
    hasil = comp == "gajah" ? "MENANG" : "KALAH";
  
  } else {
    hasil = "memasukkan pilihan tidak sesuai"
  }
  
  // Result
  alert("Kamu memilih: " + p + "\nKomputer memilih: " + comp + "\nKamu " + hasil)
  play = confirm("Mau main lagi?")
}  