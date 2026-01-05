let play = true;

while (play) {
  // Player Side
  let player = prompt("Ayo suit!! \nPilih (orang, gajah, semut): ");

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
  result = "";
  if (player == comp) {
    result = "SERI";
  } else if (player == "orang") {
    result = comp == "semut" ? "MENANG" : "KALAH";
  } else if (player == "gajah") {
    result = comp == "orang" ? "MENANG" : "KALAH";
  } else if (player == "semut") {
    result = comp == "gajah" ? "MENANG" : "KALAH";
  } else {
    result = "memasukkan pilihan tidak sesuai";
  }

  // Result
  alert(
    "Kamu memilih: " +
      player +
      "\nKomputer memilih: " +
      comp +
      "\nKamu " +
      result
  );
  play = confirm("Mau main lagi?");
}
