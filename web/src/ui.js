// The page that replaced the browser patcher: links to the README, the release and the input monitor.
(function () {
  'use strict';
  var REPO = 'https://github.com/smememe/fm1-macropad-patch';

  var STR = {
    en: {
      title: 'FM-1 Macropad Firmware',
      closed: 'The browser patcher is no longer available. Download v2.0.0 from the release page.',
      readme: 'README (read this first)',
      release: 'v2.0.0 release page',
      monitor: 'Input monitor (Chrome / Edge)'
    },
    ja: {
      title: 'FM-1 マクロパッド化ファームウェア',
      closed: 'パッチャーの公開は終了しました。v2.0.0 は配布ページからダウンロードしてください。',
      readme: '説明書 (先にお読みください)',
      release: 'v2.0.0 の配布ページ',
      monitor: '入力モニター (Chrome・Edge)'
    }
  };

  var lang = /^ja\b/i.test(navigator.language || '') ? 'ja' : 'en';

  function $(id) { return document.getElementById(id); }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = STR[lang].title;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = STR[lang][nodes[i].getAttribute('data-i18n')];
    $('lang-en').setAttribute('aria-pressed', String(lang === 'en'));
    $('lang-ja').setAttribute('aria-pressed', String(lang === 'ja'));
    $('readme-link').href = REPO + (lang === 'ja' ? '/blob/main/README.ja.md' : '#readme');
    $('release-link').href = REPO + '/releases/tag/v2.0.0';
  }

  function setup() {
    $('lang-en').addEventListener('click', function () { lang = 'en'; applyLang(); });
    $('lang-ja').addEventListener('click', function () { lang = 'ja'; applyLang(); });
    applyLang();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
