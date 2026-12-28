// Хөөсөн эрэмбэлэлтийг баганаар харуулна. ЭНЭ ФАЙЛЫГ ЗАСАХГҮЙ.
(() => {
  let toonuud = [];
  let dugaar = 0;

  const zurah = (j, bolson) => {
    const talbai = document.getElementById("baganuud");
    talbai.innerHTML = "";
    toonuud.forEach((t, i) => {
      const b = document.createElement("div");
      b.style.height = t * 3 + "px";
      if (i >= bolson) b.className = "bolson";
      else if (i === j || i === j + 1) b.className = "jishij-bga";
      talbai.append(b);
    });
  };

  window.holih = () => {
    dugaar++;
    toonuud = Array.from({ length: 14 }, () => Math.floor(Math.random() * 90) + 10);
    document.getElementById("alham").textContent = "Жишсэн: 0 удаа";
    zurah(-2, toonuud.length);
  };

  window.erembeleh = async () => {
    const minii = ++dugaar;
    let udaa = 0;
    for (let etses = toonuud.length; etses > 1; etses--) {
      for (let j = 0; j < etses - 1; j++) {
        udaa++;
        document.getElementById("alham").textContent = "Жишсэн: " + udaa + " удаа";
        if (toonuud[j] > toonuud[j + 1]) {
          [toonuud[j], toonuud[j + 1]] = [toonuud[j + 1], toonuud[j]];
        }
        zurah(j, etses);
        await new Promise((r) => setTimeout(r, 120));
        if (minii !== dugaar) return;
      }
    }
    zurah(-2, 0);
  };

  window.holih();
})();
