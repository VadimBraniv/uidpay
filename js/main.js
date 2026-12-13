(function () {
  'use strict';

  /* Меню на мобильных */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Открыть меню');
      }
    });
  }

  /* Cookie-баннер: выбор хранится 12 месяцев */
  var KEY = 'cookie-consent';
  var banner = document.getElementById('cookie-banner');
  function readChoice() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (Date.now() - data.time > 365 * 24 * 60 * 60 * 1000) return null;
      return data.value;
    } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, JSON.stringify({ value: value, time: Date.now() })); } catch (e) { /* хранилище недоступно */ }
  }
  if (banner) {
    if (!readChoice()) banner.hidden = false;
    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-consent]');
      if (!btn) return;
      saveChoice(btn.getAttribute('data-consent'));
      banner.hidden = true;
    });
  }

  /* Форма обращения: проверка без отправки на сервер (демонстрационный режим) */
  var form = document.getElementById('contact-form');
  if (form) {
    var success = document.getElementById('form-success');
    function setError(input, message) {
      var wrap = input.closest('.field, .check');
      var err = document.getElementById(input.id + '-error');
      if (wrap) wrap.classList.toggle('has-error', Boolean(message));
      if (err) err.textContent = message || '';
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    function validate() {
      var ok = true;
      var email = form.elements.email;
      var message = form.elements.message;
      var consent = form.elements.consent;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setError(email, emailOk ? '' : 'Введите email в формате name@example.com');
      if (!emailOk) ok = false;
      var msgOk = message.value.trim().length >= 5;
      setError(message, msgOk ? '' : 'Опишите вопрос, хотя бы несколько слов');
      if (!msgOk) ok = false;
      setError(consent, consent.checked ? '' : 'Нужно согласие на обработку персональных данных');
      if (!consent.checked) ok = false;
      return ok;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      success.hidden = true;
      if (!validate()) {
        var first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
      }
      form.reset();
      success.hidden = false;
      success.focus();
    });
  }
})();
