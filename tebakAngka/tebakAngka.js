// Chance
let chance = 3;

// Welcoming
alert("Selamat datang di Permainan tebak angka.\nPilih angka dari 1-10 (kesempatanmu hanya) "+ chance + "x\nSelamat Bermain...")

// Ask to play
let play = true;
while ( play ) {

  // Computer Side
  let comp = Math.floor(Math.random()*10 + 1);
  console.log(comp);
  
  // loop by chance
  for ( let i = 1; i <= chance; i++ ) {
    // Player Side
    let p = prompt("Masukkan angka tebakanmu: ");
    
    // Rules
    hasil = "";
    if ( p == comp ) {
      hasil = "BENAR";
      i = chance;
    
    } else if ( p == null ) {
      hasil = "tidak sesuai";
      i = chance;

    } else if ( p < comp ) {
      hasil = ( p < (comp - 2) ) ? "terlalu RENDAH":"MENDEKATI";
    
    } else if ( p > comp ) {
      hasil = ( p > (comp + 2) ) ? "terlalu TINGGI":"MENDEKATI";
    
    } else {
      hasil = "tidak sesuai";
    }
    
    // Printing Result
    if ( hasil == "BENAR" ) {
      alert("Angkamu " + hasil +"\nAngka yang kita cari adalah: " + comp);

    } else if ( i == chance ){
      alert("Angkamu " + hasil +"\nKesempatanmu sudah habis..." + "\nAngka yang kita cari adalah: " + comp);
      
    } else {
      alert("Angkamu " + hasil +"\nKesempatanmu tinggal " + (chance - i) + "x lagi");

    }
  }

  // Asking if want to play again
  play = confirm("Main lagi ga?");
}

// Thanks
alert("Terimakasih sudah bermain")
