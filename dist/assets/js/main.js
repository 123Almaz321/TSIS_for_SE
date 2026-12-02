(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var LIMITS = { name: 80, email: 120, message: 2000 };

  function storage(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) {
      return null;
    }
    return null;
  }

  function savedLang() {
    var v = storage('lang');
    return LANGS.indexOf(v) > -1 ? v : null;
  }

  function browserLang() {
    var list = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) > -1) return code;
    }
    return 'en';
  }

  function redirectFromRoot(body) {
    if (body.getAttribute('data-page') !== 'root' || location.search.indexOf('choose') > -1) return false;
    location.replace((savedLang() || browserLang()) + '/');
    return true;
  }

  function rememberLanguage(body) {
    if (body.getAttribute('data-lang')) storage('lang', body.getAttribute('data-lang'));
    document.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[data-lang]') : null;
      if (link) storage('lang', link.getAttribute('data-lang'));
    });
  }

  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initReveal() {
    var reveals = document.querySelectorAll('.reveal');
    var show = function (el) { el.classList.add('is-visible'); };
    var showAll = function () { reveals.forEach(show); };
    window.addEventListener('beforeprint', showAll);
    setTimeout(showAll, 2500);
    if (!('IntersectionObserver' in window)) {
      showAll();
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  function initContactForm(form) {
    var msg = function (key) { return form.getAttribute('data-' + key) || ''; };
    var fields = ['name', 'email', 'message'].map(function (id) { return document.getElementById(id); });
    var summary = form.querySelector('.form-summary');
    var status = form.querySelector('.form-status');

    function setError(field, text) {
      var error = document.getElementById(field.id + '-error');
      error.textContent = text;
      error.hidden = !text;
      if (text) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }

    function problemOf(field) {
      var value = field.value.trim();
      if (!value) return msg(field.id + '-required');
      if (value.length > LIMITS[field.id]) return msg('too-long').replace('{max}', LIMITS[field.id]);
      if (field.id === 'email' && !EMAIL.test(value)) return msg('email-invalid');
      if (field.id === 'message' && value.length < 10) return msg('message-short');
      return '';
    }

    function check(field) {
      var text = problemOf(field);
      setError(field, text);
      return !text;
    }

    function mailtoHref() {
      var name = fields[0].value.trim();
      var body = msg('label-name') + ': ' + name + '\n' + msg('label-email') + ': ' + fields[1].value.trim() + '\n\n' + fields[2].value.trim();
      return 'mailto:' + msg('to') + '?subject=' + encodeURIComponent(msg('subject') + ' — ' + name) + '&body=' + encodeURIComponent(body);
    }

    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.value.trim()) check(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.hidden = true;
      var invalid = fields.filter(function (field) { return !check(field); });
      if (invalid.length) {
        summary.textContent = msg('summary');
        summary.hidden = false;
        invalid[0].focus();
        return;
      }
      summary.hidden = true;
      var href = mailtoHref();
      status.textContent = msg('success');
      status.hidden = false;
      form.setAttribute('data-last-mailto', href);
      window.location.href = href;
    });
  }

  document.documentElement.classList.add('js');
  var body = document.body;
  if (redirectFromRoot(body)) return;
  rememberLanguage(body);
  initMenu();
  initReveal();
  var form = document.getElementById('contact-form');
  if (form) initContactForm(form);
})();
