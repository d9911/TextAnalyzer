import { copyDesign } from './infrastructure/copy-design.js';
import { onDoublePress } from './ui/double-press.js';

const RESULT_VISIBLE_MS = 3000;

/** Unmarked shortcut of the site owner: two quick presses on the footer icon copy the design prompt. */
export function createDesignPrompt({ translate, root = document }) {
  const status = root.querySelector('[data-design-status]');
  let hideTimer;

  onDoublePress(root.querySelector('[data-design-spot]'), async () => {
    let key = 'design_copied';
    try {
      await copyDesign();
    } catch (error) {
      console.error(error);
      key = 'design_copy_failed';
    }
    status.textContent = translate(key);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      status.textContent = '';
    }, RESULT_VISIBLE_MS);
  });
}
