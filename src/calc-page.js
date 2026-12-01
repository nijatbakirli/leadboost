/* ============================================================
   Калькулятор цены заявки: лид-магнит для рекламы (с 02.12.2026)
   Страницы /raschet/ и /en/calculator/ собирает scripts/build-site.mjs:
   готовый HTML без React (страница для рекламы должна открываться
   быстро), этот скрипт встраивается в неё целиком. Тексты в
   CONTENT[lang].CALC (data.jsx), скрипт получает их из
   <script id="calc-data" type="application/json">.

   Формулы (методика таргетолога):
     на одного покупателя = средний чек × доля чека на рекламу
     цена заявки          = на одного покупателя × доля заявок, которые покупают
     неделя теста         = цена заявки × 3 заявки в день × 7 дней
   Только цифры посетителя, ничего не обещаем.
   Заявка уходит в Telegram через /api/telegram (source: "calc"), всегда
   на русском. Если на странице есть пиксель Meta (window.fbq), отправка
   формы считается событием Lead, кнопка WhatsApp событием Contact.
   ============================================================ */
(function () {
  var D = JSON.parse(document.getElementById("calc-data").textContent);
  var $ = function (id) { return document.getElementById(id); };
  var form = $("calc-form");
  var lead = $("lead-form");
  var wa = $("calc-wa");
  /* все кнопки WhatsApp на странице (под формой и в «Кто считает») с текстом расчёта */
  var was = document.querySelectorAll(".js-wa");
  function setWa(href) { for (var i = 0; i < was.length; i++) was[i].href = href; }
  var state = null; /* последний расчёт: { check, share, conv, buyer, lead, test } */

  function money(n) {
    var frac = n < 10 && Math.round(n * 100) % 100 !== 0 ? 2 : 0;
    var s = new Intl.NumberFormat(D.locale, { minimumFractionDigits: frac, maximumFractionDigits: frac }).format(n < 10 ? n : Math.round(n));
    return "$" + s;
  }
  function fill(tpl, v) {
    return tpl.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ""; });
  }
  function checked(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? Number(el.value) : 0;
  }
  function readCheck() {
    var raw = String($("c-check").value || "").replace(/[\s $]/g, "").replace(",", ".");
    var n = parseFloat(raw);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function waHref(text) {
    return "https://wa.me/" + D.wa + "?text=" + encodeURIComponent(text);
  }

  function update() {
    var check = readCheck();
    var share = checked("share");
    var convIdx = checked("conv");
    var conv = D.convValues[convIdx];
    if (!check || !share || !conv) {
      state = null;
      $("r-lead").textContent = "—";
      $("r-buyer").textContent = "—";
      $("r-test").textContent = "—";
      $("r-explain").textContent = D.t.empty;
      setWa(waHref(D.t.waMsgEmpty));
      return;
    }
    var buyer = check * share / 100;
    var leadCost = buyer * conv;
    var test = leadCost * 3 * 7;
    state = { check: check, share: share, convIdx: convIdx, buyer: buyer, lead: leadCost, test: test };
    var v = {
      check: money(check), share: share + "%", buyer: money(buyer),
      conv: D.t.convs[convIdx], lead: money(leadCost), test: money(test),
    };
    $("r-lead").textContent = v.lead;
    $("r-buyer").textContent = D.t.upTo + " " + v.buyer;
    $("r-test").textContent = D.t.from + " " + v.test;
    $("r-explain").textContent = fill(D.t.explain, v);
    setWa(waHref(fill(D.t.waMsg, v)));
  }

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  form.addEventListener("submit", function (e) { e.preventDefault(); $("c-name") && $("c-name").focus(); });
  update();

  for (var i = 0; i < was.length; i++) was[i].addEventListener("click", function () {
    if (window.fbq) window.fbq("track", "Contact");
  });

  /* строка расчёта для владельца: всегда по-русски */
  function tgSummary() {
    if (!state) return "";
    var ruMoney = function (n) {
      var frac = n < 10 && Math.round(n * 100) % 100 !== 0 ? 2 : 0;
      return "$" + new Intl.NumberFormat("ru-RU", { minimumFractionDigits: frac, maximumFractionDigits: frac }).format(n < 10 ? n : Math.round(n));
    };
    return fill(D.ru.tg, {
      check: ruMoney(state.check), share: state.share + "%", conv: D.ru.convs[state.convIdx],
      lead: ruMoney(state.lead), buyer: ruMoney(state.buyer),
    });
  }

  lead.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = $("c-submit");
    var err = $("c-err");
    err.hidden = true;
    btn.disabled = true;
    btn.firstChild.nodeValue = D.t.sending;
    var nicheKey = $("c-niche").value;
    var body = {
      source: "calc",
      name: $("c-name").value.trim(),
      contact: $("c-contact").value.trim(),
      niche: nicheKey === "other" ? D.ru.other : (D.ru.niches[nicheKey] || nicheKey),
      calc: tgSummary(),
    };
    fetch("/api/telegram", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (res) {
        if (!res.ok) throw new Error("send");
        lead.hidden = true;
        $("c-ok").hidden = false;
        if (window.fbq) window.fbq("track", "Lead");
      })
      .catch(function () {
        $("c-err-link").href = wa.href;
        err.hidden = false;
      })
      .then(function () {
        btn.disabled = false;
        btn.firstChild.nodeValue = D.t.submit;
      });
  });
})();
