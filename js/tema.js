
/* Kullanıcının seçtiği temayı uygular. */
const kayitliTema = localStorage.getItem("site-temasi");

/* Daha önce tema seçilmediyse koyu tema kullanılır. */
if (kayitliTema) {
    document.documentElement.setAttribute("data-tema", kayitliTema);
} else {
    document.documentElement.setAttribute("data-tema", "koyu");
}

/* Tema değiştirme düğmesine basıldığında çalışır. */
function temaDegistir() {
    const mevcutTema = document.documentElement.getAttribute("data-tema");

    let yeniTema;

    if (mevcutTema === "koyu") {
        yeniTema = "acik";
    } else {
        yeniTema = "koyu";
    }

    document.documentElement.setAttribute("data-tema", yeniTema);

    /* Seçilen temayı tarayıcıda saklar. */
    localStorage.setItem("site-temasi", yeniTema);

    /* Düğmenin yazısını günceller. */
    const temaButonu = document.getElementById("temaButonu");

    if (temaButonu) {
        temaButonu.textContent = yeniTema === "koyu" ? "☀️ Açık Tema" : "🌙 Koyu Tema";
    }
}

/* Sayfa açıldığında düğmenin doğru görünmesini sağlar. */
document.addEventListener("DOMContentLoaded", function () {
    const temaButonu = document.getElementById("temaButonu");
    const mevcutTema = document.documentElement.getAttribute("data-tema");

    if (temaButonu) {
        temaButonu.textContent = mevcutTema === "koyu" ? "☀️ Açık Tema" : "🌙 Koyu Tema";
        temaButonu.addEventListener("click", temaDegistir);
    }
});
