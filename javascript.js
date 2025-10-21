function nilaiKeHuruf(nilai) {
  if (isNaN(nilai)) return "Tidak valid";
  const n = Number(nilai);
  if (n >= 85) return "A";
  if (n >= 70) return "B";
  if (n >= 60) return "C";
  if (n >= 40) return "D";
  if (n >= 0) return "E";
  return "Di luar jangkauan";
}

document.getElementById("submitBtn").addEventListener("click", function() {
  const depan = document.getElementById("namadepan").value;
  const belakang = document.getElementById("namabelakang").value;
  const angka = document.getElementById("nilaiAngka").value;

  const huruf = nilaiKeHuruf(angka);

  console.log("Nama Lengkap : " + depan + " " + belakang);
  console.log("Nilai Angka  : " + angka);
  console.log("Nilai Huruf  : " + huruf);
});
