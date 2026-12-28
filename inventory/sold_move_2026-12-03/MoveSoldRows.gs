/**
 * Moves an equipment row to "Sold Sheet " when Status is changed to exactly "Sold".
 * "Sold - Not Delivered" is ignored.
 * Only rows with Row Type "Unit" move.
 * Loose attachment tabs are not included.
 *
 * Equipment columns (after 2026-12-03 reorder):
 * C Machine Model, D Serial Number, E Status, F Branch, G Location,
 * H Wholegood Attachments, J Customer / Sales Order, K Notes, P KEY, T Row Type
 *
 * Sold Sheet header row 3:
 * A Model, B Serial #, C-D Location (merged header),
 * E Customer and Sale Order Number, F Sale Status,
 * G Mounted Attachments, H KEY, I Notes, J Salesman
 */

var EQUIPMENT_TABS = [
  'Sandy Equipment',
  'Springville Equipment',
  'St. George Equipment'
];
var SOLD_TAB = 'Sold Sheet ';

var EQ = {
  model: 3,
  serial: 4,
  status: 5,
  branch: 6,
  location: 7,
  attachments: 8,
  salesman: 9,
  customer: 10,
  notes: 11,
  key: 16,
  rowType: 20
};

function onEdit(e) {
  if (!e || !e.range) return;
  var sheet = e.range.getSheet();
  if (EQUIPMENT_TABS.indexOf(sheet.getName()) === -1) return;

  var startCol = e.range.getColumn();
  var endCol = e.range.getLastColumn();
  if (startCol > EQ.status || endCol < EQ.status) return;

  var startRow = Math.max(e.range.getRow(), 2);
  var endRow = e.range.getLastRow();
  if (endRow < 2) return;

  var sold = e.source.getSheetByName(SOLD_TAB);
  if (!sold) return;

  var toMove = [];
  for (var r = startRow; r <= endRow; r++) {
    var status = String(sheet.getRange(r, EQ.status).getDisplayValue()).trim();
    if (status !== 'Sold') continue;
    var rowType = String(sheet.getRange(r, EQ.rowType).getDisplayValue()).trim();
    if (rowType !== 'Unit') continue;
    var serial = String(sheet.getRange(r, EQ.serial).getDisplayValue()).trim();
    var model = String(sheet.getRange(r, EQ.model).getDisplayValue()).trim();
    if (!serial && !model) continue;
    toMove.push(r);
  }

  toMove.sort(function (a, b) { return b - a; });

  for (var i = 0; i < toMove.length; i++) {
    var row = toMove[i];
    var serial = String(sheet.getRange(row, EQ.serial).getDisplayValue()).trim();
    if (serial && serialOnSoldSheet_(sold, serial)) {
      continue;
    }
    var dest = nextSoldRow_(sold);
    sold.getRange(dest, 1, 1, 10).setValues([[
      sheet.getRange(row, EQ.model).getValue(),
      sheet.getRange(row, EQ.serial).getValue(),
      sheet.getRange(row, EQ.branch).getValue(),
      sheet.getRange(row, EQ.location).getValue(),
      sheet.getRange(row, EQ.customer).getValue(),
      'Sold',
      sheet.getRange(row, EQ.attachments).getValue(),
      sheet.getRange(row, EQ.key).getValue(),
      sheet.getRange(row, EQ.notes).getValue(),
      sheet.getRange(row, EQ.salesman).getValue()
    ]]);
    sheet.deleteRow(row);
  }
}

function serialOnSoldSheet_(sold, serial) {
  var last = sold.getLastRow();
  if (last < 1) return false;
  var vals = sold.getRange(1, 2, last, 1).getDisplayValues();
  var needle = serial.toLowerCase();
  for (var i = 0; i < vals.length; i++) {
    if (String(vals[i][0]).trim().toLowerCase() === needle) return true;
  }
  return false;
}

function nextSoldRow_(sold) {
  var last = Math.max(sold.getLastRow(), 3);
  var vals = sold.getRange(1, 1, last, 10).getDisplayValues();
  var lastUsed = 3;
  for (var i = 0; i < vals.length; i++) {
    for (var j = 0; j < vals[i].length; j++) {
      if (String(vals[i][j]).trim() !== '') {
        lastUsed = i + 1;
        break;
      }
    }
  }
  return lastUsed + 1;
}
