let şifre = prompt("şifrenizi giriniz:");
if (şifre == "72376134") {
    alert("hoşgeldiniz");
} while (şifre != "72376134") {
    alert("şifre yanlış");
    şifre = prompt("şifrenizi giriniz:");
}
function showGallery() {
    const galeri = document.getElementById("gallery");
    galeri.style.display = "flex";
    document.getElementById("effect").play();
    alert("rgb sistem nasıl olmuş" );
  } 