
/* Arayüz sesleri için ses motoru */
let sesMotoru;

/* Ses motorunu ilk kullanıcı etkileşiminde başlatır. */
async function sesMotorunuHazirla() {
    if (!sesMotoru) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;

        if (AudioContext) {
            sesMotoru = new AudioContext();
        }
    }

    if (!sesMotoru) return false;

    if (sesMotoru.state === "suspended") {
        await sesMotoru.resume();
    }

    return true;
}

/* Kısa elektronik ses oluşturur. */
function arayuzSesi(baslangic, bitis, sure, dalga) {
    if (!sesMotoru || sesMotoru.state !== "running") return;

    const osilator = sesMotoru.createOscillator();
    const sesSeviyesi = sesMotoru.createGain();

    const simdi = sesMotoru.currentTime;

    osilator.type = dalga;
    osilator.frequency.setValueAtTime(baslangic, simdi);
    osilator.frequency.exponentialRampToValueAtTime(
        bitis,
        simdi + sure
    );

    sesSeviyesi.gain.setValueAtTime(0.0001, simdi);
    sesSeviyesi.gain.exponentialRampToValueAtTime(
        0.20,
        simdi + 0.01
    );
    sesSeviyesi.gain.exponentialRampToValueAtTime(
        0.0001,
        simdi + sure
    );

    osilator.connect(sesSeviyesi);
    sesSeviyesi.connect(sesMotoru.destination);

    osilator.start(simdi);
    osilator.stop(simdi + sure);
}

/* Tema değiştirme sesi */
function temaSesi() {
    arayuzSesi(420, 620, 0.12, "sine");

    setTimeout(function () {
        arayuzSesi(620, 850, 0.12, "sine");
    }, 90);
}

/* Kullanıcı etkileşimlerine göre sesleri çalıştırır. */
document.addEventListener("click", async function (olay) {
    const hedef = olay.target.closest(
        "#temaButonu, .navbar-nav .nav-link, .btn"
    );

    if (!hedef) return;

    /* Menü bağlantısında ses için kısa süre bekler. */
    const menuBaglantisi = hedef.matches(".navbar-nav .nav-link");

    if (menuBaglantisi) {
        olay.preventDefault();
    }

    const hazir = await sesMotorunuHazirla();

    if (!hazir) return;

    if (hedef.id === "temaButonu") {
        temaSesi();
    } else if (menuBaglantisi) {
        arayuzSesi(620, 440, 0.09, "sine");
    } else {
        arayuzSesi(190, 110, 0.08, "triangle");
    }

    /* Menü bağlantısını ses başladıktan sonra açar. */
    if (menuBaglantisi) {
        const gidilecekAdres = hedef.href;

        setTimeout(function () {
            window.location.href = gidilecekAdres;
        }, 150);
    }
});
