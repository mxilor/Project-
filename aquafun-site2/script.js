document.addEventListener("DOMContentLoaded", () => {
  const $ = s => document.querySelector(s);

  // 1. Карусель горок
  const line = $("#line");
  const dots = [...document.querySelectorAll(".dot")];
  if (line && dots.length) {
    let i = 0;
    const show = n => {
      i = (n + dots.length) % dots.length;
      line.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, k) => d.classList.toggle("active", k === i));
    };
    if ($("#prev")) $("#prev").onclick = () => show(i - 1);
    if ($("#next")) $("#next").onclick = () => show(i + 1);
    dots.forEach((d, k) => d.onclick = () => show(k));
  }

  // 2. Подсчёт стоимости билета
  const qty = $("#qty");
  if (qty) {
    const tariffs = { adult: [1200, "Взрослый"], child: [800, "Детский"], family: [3200, "Семейный"] };
    const money = n => n.toLocaleString("ru-RU") + " ₽";
    const count = () => {
      const checked = $('input[name="type"]:checked');
      if (!checked) return;
      const [cost, label] = tariffs[checked.value];
      const n = Math.min(Math.max(+qty.value || 1, 1), 10);
      const price = cost * n;
      const sale = Math.round(price / 10);
      const d = $("#date") ? $("#date").value.split("-") : [];

      if ($("#sum-name")) $("#sum-name").textContent = `${label} × ${n}`;
      if ($("#sum-price")) $("#sum-price").textContent = money(price);
      if ($("#sum-sale")) $("#sum-sale").textContent = "−" + money(sale);
      if ($("#sum-total")) $("#sum-total").textContent = money(price - sale);
      if ($("#sum-date")) $("#sum-date").textContent = `${d.length === 3 ? d.reverse().join(".") : "дата не выбрана"}, ${$("#time") ? $("#time").value : ""}`;
    };

    document.addEventListener("input", e => {
      if (e.target.closest("#tickets") || e.target.name === "type" || ["date", "time", "qty"].includes(e.target.id)) count();
    });
    qty.onchange = () => { qty.value = Math.min(Math.max(+qty.value || 1, 1), 10); count(); };
    count();
  }

  // 3. Добавление и удаление отзывов
  const form = $("#revform");
  const list = $(".reviews");
  if (form && list) {
    form.onsubmit = e => {
      e.preventDefault();
      const rate = +$("#rev-rate").value;
      const card = document.createElement("div");
      card.className = "review";
      card.innerHTML = `<div class="who"><b></b><span class="stars">${"★".repeat(rate) + "☆".repeat(5 - rate)}</span><button class="del" type="button">×</button></div><p></p><small>${new Date().toLocaleDateString("ru-RU")}</small>`;
      card.querySelector("b").textContent = $("#rev-name").value;
      card.querySelector("p").textContent = $("#rev-text").value;
      list.prepend(card);
      form.reset();
      if ($("#rev-ok")) $("#rev-ok").textContent = "Спасибо! Отзыв добавлен в раздел «Отзывы».";
    };
    list.onclick = e => e.target.classList.contains("del") && e.target.closest(".review").remove();
  }
});
