const MAX_MEASURED = 20000; // characters; a longer text is not copied to find the cursor

/** The measuring frame: numbers on the top ruler and the marks of the text cursor. */
export function createStage({ stage, textarea }) {
  const [columns, rows] = stage.querySelectorAll('.ruler');
  const [columnMark, rowMark] = stage.querySelectorAll('.ruler__mark');
  const ticks = rows.querySelector('.ruler__ticks');
  const mirror = stage.querySelector('.stage__mirror');
  const cursor = document.createElement('span');
  cursor.textContent = '\u200b';

  function numberColumns() {
    columns.querySelectorAll('.ruler__number').forEach((number) => number.remove());
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;width:10ch';
    columns.append(probe);
    const ten = probe.getBoundingClientRect().width;
    probe.remove();
    const pad = parseFloat(getComputedStyle(textarea).paddingLeft);
    for (let i = 1; pad + i * ten < columns.clientWidth - 12; i += 1) {
      const number = document.createElement('span');
      number.className = 'ruler__number';
      number.textContent = i * 10;
      number.style.left = `${pad + i * ten}px`;
      columns.append(number);
    }
  }

  function markCursor() {
    const isShown = document.activeElement === textarea && textarea.value.length <= MAX_MEASURED;
    stage.classList.toggle('has-cursor', isShown);
    ticks.style.translate = `0 ${-(textarea.scrollTop % parseFloat(getComputedStyle(textarea).lineHeight))}px`;
    if (!isShown) return;
    const end = textarea.selectionEnd;
    mirror.style.width = `${textarea.clientWidth}px`;
    mirror.replaceChildren(textarea.value.slice(0, end), cursor, textarea.value.slice(end));
    const { paddingLeft, paddingTop } = getComputedStyle(mirror);
    columnMark.style.setProperty('--mark', `${cursor.offsetLeft - parseFloat(paddingLeft)}px`);
    const rowTop = Math.round((cursor.offsetTop - parseFloat(paddingTop)) / cursorRow()) * cursorRow();
    rowMark.style.setProperty('--mark', `${rowTop - textarea.scrollTop}px`);
  }

  const cursorRow = () => parseFloat(getComputedStyle(textarea).lineHeight);

  document.addEventListener('selectionchange', markCursor);
  for (const type of ['input', 'scroll', 'focus', 'blur', 'keyup', 'pointerup']) textarea.addEventListener(type, markCursor);
  new ResizeObserver(() => {
    numberColumns();
    markCursor();
  }).observe(columns);
  document.fonts.ready.then(numberColumns);

  return {
    /** Place of the text cursor in the window; the middle of the field when it is out of sight. */
    cursorPoint() {
      markCursor();
      const { left, top, width, height } = textarea.getBoundingClientRect();
      const x = cursor.offsetLeft;
      const y = cursor.offsetTop + cursorRow() / 2 - textarea.scrollTop;
      const isSeen = stage.classList.contains('has-cursor') && y >= 0 && y <= height;
      return isSeen ? { x: left + x, y: top + y } : { x: left + width / 2, y: top + height / 2 };
    },
  };
}
