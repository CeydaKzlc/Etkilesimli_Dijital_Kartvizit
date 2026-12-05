// 1. Karanlık / Aydınlık Mod Değiştirme İşlevi
// Bu fonksiyon düğmeye tıklandığında sayfanın temasını değiştirir ve düğme metnini günceller.
const temaDugmesi = document.getElementById("tema-dugmesi");

function temaDegistir() {
  const karanlikAktif = document.body.classList.toggle("dark-mode");
  if (karanlikAktif) {
    temaDugmesi.textContent = "Aydınlık Mod";
    temaDugmesi.setAttribute("aria-pressed", "true");
  } else {
    temaDugmesi.textContent = "Karanlık Mod";
    temaDugmesi.setAttribute("aria-pressed", "false");
  }
}

temaDugmesi.addEventListener("click", temaDegistir);


// 2. İletişim Formu Doğrulama İşlevi
// Bu fonksiyon form gönderilmeden önce ad, e-posta ve mesaj alanlarını kontrol eder;
// eksik veya hatalı bilgi varsa kullanıcıya textContent ile güvenli bir uyarı gösterir.
const iletisimFormu = document.getElementById("iletisim-formu");
const adInput = document.getElementById("ad-soyad");
const epostaInput = document.getElementById("eposta");
const mesajInput = document.getElementById("mesaj");
const formDurum = document.getElementById("form-durum");

function formuDogrula(event) {
  event.preventDefault();

  const ad = adInput.value.trim();
  const eposta = epostaInput.value.trim();
  const mesaj = mesajInput.value.trim();

  if (ad === "") {
    formDurum.textContent = "Lütfen adınızı ve soyadınızı yazın.";
    formDurum.className = "form-status error";
    adInput.focus();
    return;
  }

  if (!eposta.includes("@") || !eposta.includes(".") || eposta.startsWith("@") || eposta.endsWith("@")) {
    formDurum.textContent = "Lütfen geçerli bir e-posta adresi girin (ör. ornek@eposta.com).";
    formDurum.className = "form-status error";
    epostaInput.focus();
    return;
  }

  if (mesaj === "") {
    formDurum.textContent = "Lütfen göndermeden önce mesaj alanını doldurun.";
    formDurum.className = "form-status error";
    mesajInput.focus();
    return;
  }

  formDurum.textContent = "Teşekkürler " + ad + "! Mesajınız doğrulandı (demo modunda sunucuya gönderilmez).";
  formDurum.className = "form-status success";
  iletisimFormu.reset();
}

iletisimFormu.addEventListener("submit", formuDogrula);


// 3. Rastgele Animasyon ve Oyun Fikri Üretici İşlevi
// Bu fonksiyon listeden rastgele bir proje fikri seçer ve aynı fikrin üst üste
// gelmesini engelleyerek sonucu sayfada gösterir.
const ilhamDugmesi = document.getElementById("ilham-dugmesi");
const ilhamMetni = document.getElementById("ilham-metni");
const fikirler = [
  "Kısa Animasyon: Kayıp bir eskiz defterinin sayfaları arasında yolunu arayan kağıt karakter.",
  "Bağımsız Oyun: Işık ve gölgeyi kullanarak bulmacaları çözen 2D platform oyunu.",
  "İnteraktif Hikâye: Seçimlere göre renk paleti ve müziği değişen kısa dijital çizgi roman.",
  "Oyun Mekaniği: Karakterin çizdiği nesnelerin ekranda canlanıp köprüye dönüştüğü mini bulmaca."
];
let sonSecilen = -1;

function fikirUret() {
  let rastgeleIndex = Math.floor(Math.random() * fikirler.length);
  if (rastgeleIndex === sonSecilen) {
    rastgeleIndex = (rastgeleIndex + 1) % fikirler.length;
  }
  sonSecilen = rastgeleIndex;
  ilhamMetni.textContent = fikirler[rastgeleIndex];
}

ilhamDugmesi.addEventListener("click", fikirUret);
