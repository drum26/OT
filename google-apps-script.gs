/**
 * Журнал результатов теста по Правилам безопасности ОПЧС (Google Таблица).
 *
 * Установка:
 * 1. Создайте Google Таблицу, откройте «Расширения → Apps Script».
 * 2. Вставьте этот код вместо содержимого, замените LEADER_KEY на свой ключ.
 * 3. «Развернуть → Новое развертывание → Веб-приложение»:
 *    выполнять от имени «Я», доступ «Все». Скопируйте адрес веб-приложения.
 * 4. В файле index.html впишите этот адрес в строку  const SHEETS_URL = "...";
 * 5. Разместите index.html на любом сайте или сервере (например, во внутренней сети).
 *    Работники открывают ссылку, результаты появляются на листе «Результаты»,
 *    а вкладка «Рейтинг» на странице открывается по ключу руководителя.
 *    Засчитывается только первая попытка работника (по ФИО); повторные строки
 *    сохраняются в таблице, но в рейтинге помечаются как не засчитанные.
 *    Тестов может быть несколько: столбец «Тест» хранит код теста (pb, ptv, ...),
 *    одна попытка засчитывается отдельно по каждому тесту.
 */
const SHEET_NAME = 'Результаты';
const LEADER_KEY = 'ЗАМЕНИТЕ-НА-СВОЙ-КЛЮЧ'; // ключ вписывайте только в редакторе Apps Script, не на GitHub
const HEADERS = ['id', 'Дата', 'ФИО', 'Подразделение', 'Должность', 'Баллы', 'Макс', 'Процент', 'Зачёт', 'Время, с', 'Ошибки (задания)', 'Источник', 'Профиль', 'Выпавшие задания', 'Тест'];
const PB_PROFILES = ['rescue', 'instructor', 'driverInstr', 'driver', 'shift', 'deputy', 'mixed', 'dispatch', 'inspect'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEADERS); sh.setFrozenRows(1); }
  if (sh.getRange(1, HEADERS.length).getValue() === '') sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  return sh;
}
// Тест строки: столбец «Тест», а для старых строк — по столбцу «Профиль»
function testOf_(row) {
  const t = String(row[14] || '').trim();
  if (t) return t;
  const prof = String(row[12] || '').trim();
  return !prof || PB_PROFILES.indexOf(prof) >= 0 ? 'pb' : prof;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function safe_(v, n) { let s = String(v == null ? '' : v).slice(0, n || 200); if (/^[=+\-@]/.test(s)) s = "'" + s; return s; }

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.action !== 'save' || !body.run) return out_({ ok: false, error: 'action' });
    const r = body.run;
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sh = sheet_();
      const n = sh.getLastRow();
      const ids = n > 1 ? sh.getRange(2, 1, n - 1, 1).getValues().map(x => String(x[0])) : [];
      if (ids.indexOf(String(r.id)) < 0) {
        sh.appendRow([safe_(r.id, 40), new Date(r.at), safe_(r.fio, 120), safe_(r.unit, 120), safe_(r.pos, 80),
          Number(r.score) || 0, Number(r.max) || 0, Number(r.pct) || 0, Number(r.pct) >= 80 ? 'да' : 'нет',
          Number(r.sec) || 0, (Array.isArray(r.wrong) ? r.wrong : []).join(','), safe_(r.src, 20),
          safe_(r.prof, 20), (Array.isArray(r.asked) ? r.asked : []).join(','), safe_(r.test || 'pb', 20)]);
      }
    } finally { lock.releaseLock(); }
    return out_({ ok: true });
  } catch (err) { return out_({ ok: false, error: String(err) }); }
}

function norm_(s) { return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase().replace(/ё/g, 'е'); }

function doGet(e) {
  // Проверка, проходил ли работник тест (одна попытка на работника)
  if (e.parameter.action === 'check') {
    const k = norm_(e.parameter.fio), test = String(e.parameter.test || 'pb');
    const v = sheet_().getDataRange().getValues(); v.shift();
    const rows = v.filter(r => norm_(String(r[2]).replace(/^'/, '')) === k && testOf_(r) === test).sort((a, b) => new Date(a[1]) - new Date(b[1]));
    return out_(rows.length ? { ok: true, v: 2, exists: true, at: new Date(rows[0][1]).toISOString(), pct: rows[0][7] } : { ok: true, v: 2, exists: false });
  }
  if ((e.parameter.key || '') !== LEADER_KEY) return out_({ ok: false, error: 'key' });
  const v = sheet_().getDataRange().getValues();
  v.shift();
  return out_({ ok: true, v: 2, runs: v.map(row => ({
    id: String(row[0]), at: new Date(row[1]).toISOString(), fio: row[2], unit: row[3], pos: row[4],
    score: row[5], max: row[6], pct: row[7], sec: row[9], wrong: String(row[10] || '').split(',').filter(String), src: row[11],
    prof: row[12] || '', asked: String(row[13] || '').split(',').filter(String), test: testOf_(row)
  })) });
}
