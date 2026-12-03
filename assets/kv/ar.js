/* KAVITY · Arabic pages: the text that the page scripts insert (3D viewer, hotel tour, gallery, search labels) is put
   into Arabic here, from the same translation memory as the pages (scripts/ar_v45/build.py writes this file). */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  if (html.lang !== 'ar') return;
  var D = {"Architectural & finishing":"الأنظمة المعمارية والتشطيبات","Architectural expansion joints":"فواصل التمدد المعمارية","Basket trays":"حوامل الكوابل الشبكية","Cable ladders":"سلالم الكوابل (كيبل لادر)","Cable trays & accessories":"حوامل الكوابل (كيبل تري) وملحقاتها","Cable trunking":"مجاري الكوابل (كيبل ترنك)","Civil solutions":"الحلول الإنشائية","Close":"إغلاق","Company":"الشركة","Dark mode":"الوضع الداكن","Entrance matting, profiles & wall protection":"دعاسات المداخل والبروفايلات وحماية الجدران","Façade fixation":"تثبيت الواجهات","Garbage & linen chutes":"مجاري النفايات والبياضات (الشوت)","Light mode":"الوضع الفاتح","Mechanical cladding fixation":"التثبيت الميكانيكي لكسوة الواجهات","Metal ceiling grid systems":"أنظمة الهياكل المعدنية للأسقف","No results — try a product name or code":"لا توجد نتائج — جرّب اسم منتج أو رمزه","Page":"صفحة","Pipe clamps & hangers":"مرابط وعلّاقات الأنابيب","Plaster beads & expanded metal":"زوايا القصارة والشبك المعدني الممدد","Product":"منتج","Raised access flooring":"الأرضيات المرتفعة (ريزد فلور)","System":"نظام","info.jordan@kabrillc.com":"info.jordan@kabrillc.com"};
  var RX = [[/^Photo (\d+)$/, 'صورة $1'], [/^Photo (\d+) of (\d+)$/, 'صورة $1 من $2'], [/^(\d+) projects?$/, '$1 مشروع'], [/^3D model: (.+)$/, 'مجسّم ثلاثي الأبعاد: $1']];
  var ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
  function tr (s) {
    var k = s.replace(/[\s ]+/g, ' ').trim();
    if (!k || !/[A-Za-z]{2}/.test(k)) return null;
    var v = D[k];
    if (!v) for (var i = 0; i < RX.length && !v; i++) if (RX[i][0].test(k)) v = k.replace(RX[i][0], function () { var a = arguments, o = RX[i][1]; return o.replace(/\$(\d)/g, function (_, n) { return D[a[n]] || a[n]; }); });
    return v ? s.replace(s.trim(), v) : null;
  }
  function skip (el) { return el.closest && el.closest('script,style,[lang="en"],[data-kv-keep]'); }
  function text (n) { if (n.parentNode && skip(n.parentNode)) return; var v = tr(n.nodeValue); if (v != null && v !== n.nodeValue) n.nodeValue = v; }
  function attrs (el) { for (var i = 0; i < ATTRS.length; i++) { var a = el.getAttribute(ATTRS[i]); if (a) { var v = tr(a); if (v != null && v !== a) el.setAttribute(ATTRS[i], v); } } }
  function walk (n) {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1 || skip(n)) return;
    attrs(n);
    var w = d.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), c;
    while ((c = w.nextNode())) { if (c.nodeType === 3) text(c); else if (!skip(c)) attrs(c); }
  }
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if (m.type === 'childList') for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      else if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes' && m.target.nodeType === 1 && !skip(m.target)) attrs(m.target);
    }
  }).observe(html, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();
