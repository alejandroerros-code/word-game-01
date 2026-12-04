// Keyboard input: letters type into the current word, Enter banks it,
// Backspace deletes, S shuffles the rack, Space confirms, P pauses.
// Keys are collected per frame so the loop can act on them once.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

export function createInput() {
  const actions = { letters: [], backspace: 0, submit: 0, shuffle: 0, flags: 0 };

  function onKey(event) {
    if (event.repeat) return;
    const key = event.key;
    if (/^[a-zA-Z]$/.test(key)) {
      actions.letters.push(key.toUpperCase());
      event.preventDefault();
    } else if (key === 'Backspace') {
      actions.backspace += 1;
      event.preventDefault();
    } else if (key === 'Enter') {
      actions.submit += 1;
      event.preventDefault();
    } else if (key === 's' || key === 'S') {
      actions.shuffle += 1;
    } else if (key === ' ') {
      actions.flags |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (key === 'p' || key === 'P' || key === 'Escape') {
      actions.flags |= ACTION_PAUSE;
    }
  }

  window.addEventListener('keydown', onKey);

  return {
    /** Take this frame's queued actions, clearing the queue. */
    take() {
      const taken = {
        letters: actions.letters,
        backspace: actions.backspace,
        submit: actions.submit,
        shuffle: actions.shuffle,
        flags: actions.flags,
      };
      actions.letters = [];
      actions.backspace = 0;
      actions.submit = 0;
      actions.shuffle = 0;
      actions.flags = 0;
      return taken;
    },
  };
}
