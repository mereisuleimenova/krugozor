/* Кругозор: общие скрипты */
(function () {
  // меню на телефоне
  var burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
  if (burger) burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
  });

  // окно входа
  var dlg = document.getElementById('login');
  document.querySelectorAll('[data-login]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); if (dlg && dlg.showModal) dlg.showModal(); });
  });
  if (dlg) {
    dlg.querySelector('.x').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      dlg.querySelector('.msg').textContent = 'Личный кабинет откроется после запуска. Оставьте почту внизу главной страницы, и мы напишем.';
    });
  }

  // форма «Остались вопросы?»
  var f = document.getElementById('contact-form');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = f.email.value.trim(), msg = f.querySelector('.msg');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { msg.textContent = 'Проверьте адрес почты.'; return; }
    msg.textContent = 'Спасибо! Мы свяжемся с вами по адресу ' + v + '.';
    f.reset();
  });

  // домашнее задание
  var box = document.getElementById('hw');
  if (box && window.QUIZ) {
    var Q = window.QUIZ.questions, st = { i: 0, sel: null, checked: false, score: 0 };
    var next = window.QUIZ.next;
    var render = function () {
      var total = Q.length, h = '';
      h += '<div class="top"><span>' + window.QUIZ.label + '</span><span>Можно с телефона</span></div>';
      h += '<h2>Домашнее задание</h2>';
      if (st.i < total) {
        var q = Q[st.i];
        h += '<div><div class="cnt">Вопрос ' + (st.i + 1) + ' из ' + total + '</div><div class="segs" style="grid-template-columns:repeat(' + total + ',1fr)">';
        for (var k = 0; k < total; k++) h += '<i class="' + (k <= st.i ? 'on' : '') + '"></i>';
        h += '</div></div><div class="q">' + q.text + '</div><div class="opts" role="radiogroup">';
        q.options.forEach(function (o, k) {
          var c = 'opt', mark = '';
          if (st.checked) {
            if (k === q.right) { c += ' ok'; mark = '✓ '; }
            else if (k === st.sel) { c += ' bad'; mark = '✕ '; }
            else c += ' dim';
          } else if (k === st.sel) c += ' sel';
          h += '<button type="button" class="' + c + '" data-k="' + k + '" role="radio" aria-checked="' + (k === st.sel) + '"' + (st.checked ? ' disabled' : '') + '><span class="dot"></span><span>' + mark + o + '</span></button>';
        });
        h += '</div>';
        if (st.checked) {
          var right = st.sel === q.right;
          h += '<div class="expl ' + (right ? 'ok' : 'bad') + '"><b>' + (right ? 'Верно!' : 'Не совсем.') + '</b><span>' + q.explain + '</span></div>';
        }
        var lbl = st.checked ? (st.i === total - 1 ? 'Показать результат' : 'Следующий вопрос →') : 'Проверить ответ';
        h += '<div><button type="button" class="btn" id="main"' + (!st.checked && st.sel === null ? ' disabled' : '') + '>' + lbl + '</button></div>';
      } else {
        var t = window.QUIZ.retry;
        if (st.score === total) t = 'Все ответы верные! Домашка засчитана.';
        else if (st.score === total - 1) t = 'Почти идеально. Пояснение к ошибке поможет запомнить.';
        h += '<div class="score">' + st.score + ' из ' + total + '</div><p>' + t + '</p>';
        h += '<div class="row"><a class="btn" href="' + next.href + '">' + next.label + '</a><button type="button" class="btn btn-ghost" id="again">Пройти заново</button></div>';
      }
      box.innerHTML = h;
      box.querySelectorAll('.opt').forEach(function (b) {
        b.addEventListener('click', function () { if (!st.checked) { st.sel = +b.dataset.k; render(); } });
      });
      var m = document.getElementById('main');
      if (m) m.addEventListener('click', function () {
        if (!st.checked) { if (st.sel === null) return; st.checked = true; if (st.sel === Q[st.i].right) st.score++; }
        else { st.i++; st.sel = null; st.checked = false; }
        render();
      });
      var a = document.getElementById('again');
      if (a) a.addEventListener('click', function () { st = { i: 0, sel: null, checked: false, score: 0 }; render(); });
    };
    render();
  }
})();
