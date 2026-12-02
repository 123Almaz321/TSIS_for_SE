(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];
  document.documentElement.classList.add('js');

  function saveLang(lang) {
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}
  }

  function savedLang() {
    try {
      var v = localStorage.getItem('lang');
      return LANGS.indexOf(v) > -1 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function browserLang() {
    var list = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) > -1) return code;
    }
    return 'en';
  }

  var body = document.body;

  if (body.getAttribute('data-page') === 'root' && location.search.indexOf('choose') === -1) {
    location.replace((savedLang() || browserLang()) + '/');
    return;
  }

  if (body.getAttribute('data-lang')) saveLang(body.getAttribute('data-lang'));

  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[data-lang]') : null;
    if (link) saveLang(link.getAttribute('data-lang'));
  });

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  var showAll = function () {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  };
  window.addEventListener('beforeprint', showAll);
  setTimeout(showAll, 2500);
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  var form = document.getElementById('contact-form');
  if (!form) return;

  var msg = function (key) { return form.getAttribute('data-' + key) || ''; };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var LIMITS = { name: 80, email: 120, message: 2000 };

  function setError(field, text) {
    var error = document.getElementById(field.id + '-error');
    if (text) {
      field.setAttribute('aria-invalid', 'true');
      error.textContent = text;
      error.hidden = false;
    } else {
      field.removeAttribute('aria-invalid');
      error.textContent = '';
      error.hidden = true;
    }
  }

  function check(field) {
    var value = field.value.trim();
    var text = '';
    if (!value) {
      text = msg(field.id + '-required');
    } else if (value.length > LIMITS[field.id]) {
      text = msg('too-long').replace('{max}', LIMITS[field.id]);
    } else if (field.id === 'email' && !EMAIL.test(value)) {
      text = msg('email-invalid');
    } else if (field.id === 'message' && value.length < 10) {
      text = msg('message-short');
    }
    setError(field, text);
    return !text;
  }

  var fields = ['name', 'email', 'message'].map(function (id) { return document.getElementById(id); });
  var summary = form.querySelector('.form-summary');
  var status = form.querySelector('.form-status');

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
    var name = fields[0].value.trim();
    var email = fields[1].value.trim();
    var text = fields[2].value.trim();
    var bodyText = msg('label-name') + ': ' + name + '\n' + msg('label-email') + ': ' + email + '\n\n' + text;
    var href = 'mailto:' + msg('to') + '?subject=' + encodeURIComponent(msg('subject') + ' — ' + name) + '&body=' + encodeURIComponent(bodyText);
    status.textContent = msg('success');
    status.hidden = false;
    form.setAttribute('data-last-mailto', href);
    window.location.href = href;
  });
})();
