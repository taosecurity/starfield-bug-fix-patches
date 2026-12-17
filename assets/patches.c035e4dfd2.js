(function () {
  document.querySelectorAll('.bar[data-table]').forEach(function (bar) {
    var table = document.getElementById(bar.getAttribute('data-table'));
    if (!table) return;
    var rows = Array.prototype.slice.call(table.tBodies[0].rows);
    // each row's text, lowercased once (the Evidence folds are included, so the placeholder says so)
    var text = rows.map(function (tr) { return tr.textContent.toLowerCase(); });
    var box = bar.querySelector('input[type=search]');
    var selects = bar.querySelectorAll('select[data-filter]');
    var shown = bar.querySelector('.shown');
    function apply() {
      var q = box.value.trim().toLowerCase();
      var n = 0;
      rows.forEach(function (tr, i) {
        var ok = !q || text[i].indexOf(q) !== -1;
        selects.forEach(function (s) {
          if (ok && s.value && tr.getAttribute('data-' + s.getAttribute('data-filter')) !== s.value) ok = false;
        });
        tr.hidden = !ok;
        if (ok) n++;
      });
      shown.textContent = n + ' of ' + rows.length + ' shown';
    }
    box.addEventListener('input', apply);
    selects.forEach(function (s) { s.addEventListener('change', apply); });
    // a page restored from the back-forward cache keeps the form values, so filter again
    window.addEventListener('pageshow', apply);
    apply();
  });
})();
