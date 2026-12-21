// Balok Ceria <-> TumbuhTahu Core: koin dari menyusun bangunan; bangunan tambahan dibuka lewat Garasi.
// Core gagal dimuat -> game tetap jalan dengan bangunan gratis. Progres lama tidak disentuh.
(function () {
  'use strict';
  var GAME = 'balok', FREE = ['rumah', 'mobil', 'pohon', 'kereta'];
  var ALL = ['rumah', 'menara', 'kereta', 'mobil', 'pohon', 'istana', 'jembatan', 'robot', 'roket', 'kapal'];
  var $ = function (i) { return document.getElementById(i); };
  function token() { try { var s = JSON.parse(localStorage.getItem('rm-session') || 'null'); return s && s.access_token && s.expires_at - 30 > Date.now() / 1000 ? s.access_token : null; } catch (_) { return null; } }
  var TT = null;
  try { if (window.TumbuhTahu) TT = window.TumbuhTahu.createDefault({ apiBase: window.TT_API || '', devMode: !!window.TT_DEV, getAuthToken: token,
    onOpenAccount: function () { location.assign('/masuk/?next=' + encodeURIComponent(location.pathname)); } }); } catch (e) { console.warn('[balok] Core gagal', e); }
  function owns(id) { return TT ? TT.owns(GAME + '_' + id) : FREE.indexOf(id) >= 0; }
  function open() { if (!TT) return; TT.openGarage(GAME, { title: 'Garasi Bangunan', icon: '🧱', onEquip: function (it) { var id = it.id.slice(GAME.length + 1), b = document.querySelector('#tpls button[data-tpl="' + id + '"]'); if (b) b.click(); }, onClose: paint }); }
  function paint() {
    var g = $('tpls'); if (g) for (var i = 0; i < g.children.length; i++) g.children[i].classList.toggle('ttLock', !owns(g.children[i].dataset.tpl));
    var n = $('coinN'); if (n && TT) n.textContent = TT.coins();
  }
  function day() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  window.BalokEco = { TT: TT, owns: owns, open: open, coins: function () { return TT ? TT.coins() : 0; },
    built: function (id) { if (TT) TT.reward(GAME, 'bangunan_jadi', 'balok:' + id + ':' + day()); } };
  function init() {
    var bar = $('topbar');
    if (TT && bar) { var k = document.createElement('button'); k.id = 'btnKoin'; k.className = 'chip'; k.type = 'button'; k.title = 'Garasi dan koin'; k.innerHTML = '<span>🪙 <b id="coinN">0</b></span>'; k.addEventListener('click', open); var h = bar.querySelector('a.chip'); h ? h.after(k) : bar.prepend(k); }
    if (TT) { ['coins', 'owned', 'equip'].forEach(function (e) { TT.on(e, paint); }); TT.init().catch(function () {}); }
    paint(); var g = $('tpls'); if (g) new MutationObserver(paint).observe(g, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();
