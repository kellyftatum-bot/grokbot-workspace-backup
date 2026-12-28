/**
 * Daily sold-row move for the Wholegoods sheet.
 *
 * Every day at about 5:30 PM Mountain time, rows on the six store tabs whose
 * Status is exactly "Sold" are copied to the Sold Sheet and removed from the
 * store tab. "Sold - Not Delivered" (or any other text) stays where it is.
 *
 * Columns are found by their header names in row 1, so re-ordering columns on a
 * store tab does not break the move.
 *
 * Setup (once): run installDailyTrigger() and accept the permission prompt.
 * Check without moving anything: run previewSoldRows() and open View > Logs.
 */

var SOLD_TAB = 'Sold Sheet ';           // note the trailing space in the tab name
var LOCK_WAIT_MS = 30000;
var PENDING_KEY = 'pendingSoldDeletes';

// Quantity lines (Qty greater than 1) marked Sold are left in place, because
// the sheet can't tell how many of them sold. Set to false to move them anyway.
var HOLD_MULTI_QTY_LINES = true;

var STORE_TABS = [
  { name: 'Sandy Equipment',               kind: 'equipment' },
  { name: 'Springville Equipment',         kind: 'equipment' },
  { name: 'St. George Equipment',          kind: 'equipment' },
  { name: 'Sandy Loose Attachments',       kind: 'loose' },
  { name: 'Springville Loose Attachments', kind: 'loose' },
  { name: 'St. George Loose Attachments',  kind: 'loose' }
];

// Header text (matched ignoring case, spaces and punctuation, beginning-of-text match)
var HEADERS = {
  equipment: {
    status: 'Status', model: 'Machine Model', serial: 'Serial Number',
    branch: 'Branch', location: 'Location', attachments: 'Wholegood Attachments',
    salesman: 'Salesman', customer: 'Customer / Sales Order', notes: 'Notes',
    key: 'KEY', rowType: 'Row Type'
  },
  loose: {
    status: 'Status', part: 'Part Number', description: 'Description', serial: 'Serial',
    qty: 'Qty', branch: 'Branch', location: 'Location', fits: 'Fits',
    salesman: 'Salesman', customer: 'Customer', notes: 'Notes', rowType: 'Row Type'
  }
};

// Row types that may move. Section rows ("Model Group", "Fits Group"), "Part",
// "Count Line" and "Incomplete Row" never move.
var MOVABLE_ROW_TYPES = {
  equipment: ['Unit'],
  loose: ['Unit', 'Single-Line Item']
};

/* ------------------------------------------------------------------ */
/* Entry points                                                        */
/* ------------------------------------------------------------------ */

function moveSoldRowsDaily() {
  var lock = LockService.getDocumentLock();
  if (!lock.tryLock(LOCK_WAIT_MS)) {
    Logger.log('Another edit is running; will try again tomorrow.');
    return;
  }
  try {
    runMove_(false);
  } finally {
    lock.releaseLock();
  }
}

function previewSoldRows() {
  var plan = runMove_(true);
  Logger.log(formatPlan_(plan));
  return plan;
}

function installDailyTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    var fn = t.getHandlerFunction();
    if (fn === 'moveSoldRowsDaily' || fn === 'onEdit') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('moveSoldRowsDaily')
    .timeBased()
    .atHour(17)
    .nearMinute(30)
    .everyDays(1)
    .inTimezone('America/Denver')
    .create();
  Logger.log('Daily trigger installed for about 5:30 PM America/Denver.');
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

function runMove_(dryRun) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sold = ss.getSheetByName(SOLD_TAB);
  if (!sold) throw new Error('Sold Sheet tab not found');

  if (!dryRun) finishPendingDeletes_(ss);

  var soldSerials = loadSoldSerials_(sold);
  var plans = [];

  STORE_TABS.forEach(function (def) {
    var sheet = ss.getSheetByName(def.name);
    if (!sheet) { plans.push({ tab: def.name, error: 'tab not found', moves: [], held: [], dups: [] }); return; }
    var values = sheet.getDataRange().getValues();
    var plan = planTab_(def, values, soldSerials);
    plan.tab = def.name;
    plans.push(plan);
  });

  if (dryRun) return plans;

  var allMoves = [];
  plans.forEach(function (p) {
    p.moves.forEach(function (m) { allMoves.push({ tab: p.tab, move: m }); });
  });
  if (!allMoves.length) return plans;

  // 1) copy to the Sold Sheet
  var start = nextSoldRow_(sold);
  var out = allMoves.map(function (x) { return x.move.out; });
  sold.getRange(start, 1, out.length, 10).setValues(out);
  SpreadsheetApp.flush();

  // 2) remember what must be deleted, in case the run is cut short
  var pending = allMoves.map(function (x) { return { tab: x.tab, sig: x.move.sig }; });
  PropertiesService.getDocumentProperties().setProperty(PENDING_KEY, JSON.stringify(pending));

  // 3) delete from the store tabs, bottom to top
  plans.forEach(function (p) {
    var sheet = ss.getSheetByName(p.tab);
    p.moves.slice().sort(function (a, b) { return b.row - a.row; }).forEach(function (m) {
      sheet.deleteRow(m.row);
    });
  });
  PropertiesService.getDocumentProperties().deleteProperty(PENDING_KEY);
  return plans;
}

// If a previous run copied rows but stopped before deleting them, finish the delete.
function finishPendingDeletes_(ss) {
  var raw = PropertiesService.getDocumentProperties().getProperty(PENDING_KEY);
  if (!raw) return;
  var pending = JSON.parse(raw);
  STORE_TABS.forEach(function (def) {
    var sheet = ss.getSheetByName(def.name);
    if (!sheet) return;
    var mine = pending.filter(function (p) { return p.tab === def.name; });
    if (!mine.length) return;
    var values = sheet.getDataRange().getValues();
    var plan = planTab_(def, values, {}, true);
    var sigs = {};
    mine.forEach(function (p) { sigs[p.sig] = true; });
    plan.moves.filter(function (m) { return sigs[m.sig]; })
      .sort(function (a, b) { return b.row - a.row; })
      .forEach(function (m) { sheet.deleteRow(m.row); });
  });
  PropertiesService.getDocumentProperties().deleteProperty(PENDING_KEY);
}

/* ------------------------------------------------------------------ */
/* Planning (pure logic: no spreadsheet calls)                         */
/* ------------------------------------------------------------------ */

function norm_(s) { return String(s === null || s === undefined ? '' : s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
function txt_(v) { return String(v === null || v === undefined ? '' : v).trim(); }

function findColumns_(kind, headerRow) {
  var wanted = HEADERS[kind];
  var cols = {};
  var normHeaders = headerRow.map(norm_);
  Object.keys(wanted).forEach(function (k) {
    var w = norm_(wanted[k]);
    var idx = normHeaders.indexOf(w);
    if (idx === -1) {
      for (var i = 0; i < normHeaders.length; i++) {
        if (normHeaders[i] && normHeaders[i].indexOf(w) === 0) { idx = i; break; }
      }
    }
    cols[k] = idx;
  });
  return cols;
}

function planTab_(def, values, soldSerials, ignoreDupAndHold) {
  var plan = { moves: [], held: [], dups: [], skippedOtherSold: [] };
  if (!values.length) return plan;
  var c = findColumns_(def.kind, values[0]);
  if (c.status < 0 || c.rowType < 0) { plan.error = 'Status or Row Type column not found'; return plan; }
  var get = function (row, key) { return c[key] >= 0 ? row[c[key]] : ''; };

  for (var r = 1; r < values.length; r++) {
    var row = values[r];
    var status = txt_(row[c.status]);
    if (status.toLowerCase().indexOf('sold') === 0 && status !== 'Sold') {
      plan.skippedOtherSold.push({ row: r + 1, status: status });
      continue;
    }
    if (status !== 'Sold') continue;
    var rowType = txt_(row[c.rowType]);
    if (MOVABLE_ROW_TYPES[def.kind].indexOf(rowType) === -1) continue;   // section / part / count rows never move

    var serial = txt_(get(row, 'serial'));
    var label = def.kind === 'equipment' ? txt_(get(row, 'model')) : txt_(get(row, 'part'));
    if (!serial && !label) continue;

    var qtyRaw = def.kind === 'loose' ? get(row, 'qty') : '';
    var qty = Number(qtyRaw);
    if (!ignoreDupAndHold && HOLD_MULTI_QTY_LINES && def.kind === 'loose' && qty > 1) {
      plan.held.push({ row: r + 1, label: label, qty: qty, reason: 'quantity ' + qty });
      continue;
    }

    var out = def.kind === 'equipment' ? mapEquipment_(row, get) : mapLoose_(row, get);
    var sig = JSON.stringify([def.name, rowType, label, serial, txt_(get(row, 'location')), txt_(qtyRaw)]);
    var move = { row: r + 1, out: out, sig: sig, serial: serial, label: label };

    if (!ignoreDupAndHold && serial && soldSerials[serial.toLowerCase()]) {
      plan.dups.push(move);          // already on the Sold Sheet: leave the row for a person to look at
      continue;
    }
    plan.moves.push(move);
  }
  return plan;
}

// Sold Sheet columns: A Model, B Serial #, C-D Location, E Customer and Sale Order,
// F Sale Status, G Mounted Attachments, H KEY, I Notes, J Salesman
function mapEquipment_(row, get) {
  return [
    safe_(get(row, 'model')),
    safe_(get(row, 'serial')),
    safe_(get(row, 'branch')),
    safe_(get(row, 'location')),
    safe_(get(row, 'customer')),
    'Sold',
    safe_(get(row, 'attachments')),
    safe_(get(row, 'key')),
    safe_(get(row, 'notes')),
    safe_(get(row, 'salesman'))
  ];
}

// Loose attachments: A Part Number, B Serial / ID, C-D Branch and Location,
// E Customer and Sale Order, F Sale Status, G (blank), H (blank),
// I Notes (description, qty, fits, then the original note), J Salesman
function mapLoose_(row, get) {
  var bits = [];
  var d = txt_(get(row, 'description')); if (d) bits.push(d);
  var q = txt_(get(row, 'qty')); if (q && Number(q) !== 1) bits.push('Qty ' + q);
  var f = txt_(get(row, 'fits')); if (f) bits.push('Fits ' + f);
  var n = txt_(get(row, 'notes')); if (n) bits.push(n);
  return [
    safe_(get(row, 'part')),
    safe_(get(row, 'serial')),
    safe_(get(row, 'branch')),
    safe_(get(row, 'location')),
    safe_(get(row, 'customer')),
    'Sold',
    '',
    '',
    bits.join(' - '),
    safe_(get(row, 'salesman'))
  ];
}

// Keep text that starts with "=" from turning into a formula.
function safe_(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string' && /^[=+@-]/.test(v) && isNaN(Number(v))) return "'" + v;
  return v;
}

/* ------------------------------------------------------------------ */
/* Sold Sheet helpers                                                  */
/* ------------------------------------------------------------------ */

function loadSoldSerials_(sold) {
  var last = sold.getLastRow();
  var map = {};
  if (last < 1) return map;
  sold.getRange(1, 1, last, 2).getDisplayValues().forEach(function (r) {
    [r[0], r[1]].forEach(function (v) {
      var s = String(v).trim().toLowerCase();
      if (s) map[s] = true;
    });
  });
  return map;
}

function nextSoldRow_(sold) {
  var last = Math.max(sold.getLastRow(), 3);
  var vals = sold.getRange(1, 1, last, 10).getDisplayValues();
  var lastUsed = 3;
  for (var i = 0; i < vals.length; i++) {
    for (var j = 0; j < vals[i].length; j++) {
      if (String(vals[i][j]).trim() !== '') { lastUsed = i + 1; break; }
    }
  }
  return lastUsed + 1;
}

function formatPlan_(plans) {
  var lines = [];
  plans.forEach(function (p) {
    lines.push(p.tab + (p.error ? ' - ' + p.error : ''));
    p.moves.forEach(function (m) { lines.push('  MOVE row ' + m.row + ': ' + m.out.slice(0, 5).join(' | ')); });
    p.dups.forEach(function (m) { lines.push('  SKIP row ' + m.row + ' (already on Sold Sheet): ' + (m.serial || m.label)); });
    p.held.forEach(function (m) { lines.push('  HOLD row ' + m.row + ' (' + m.reason + '): ' + m.label); });
    (p.skippedOtherSold || []).forEach(function (m) { lines.push('  STAYS row ' + m.row + ': ' + m.status); });
  });
  return lines.join('\n');
}
