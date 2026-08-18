/**
 * Math — official Dripnex plugin.
 * Inserts a display-math fence. KaTeX preview is built into the app.
 * Must be CommonJS.
 */

const SNIPPET = ['$$', 'E = mc^2', '$$', ''].join('\n');

function insert(context, text) {
  if (!context.editor || typeof context.editor.insertAtCursor !== 'function') {
    return false;
  }
  context.editor.insertAtCursor(text);
  return true;
}

module.exports = {
  id: 'math',
  name: 'Math',
  version: '0.1.0',
  description: 'Insert a LaTeX math fence at the cursor. KaTeX rendering ships with Dripnex.',

  activate(context) {
    const remove = context.menu.add({
      label: 'Insert Math Block',
      click: () => insert(context, SNIPPET),
    });

    context.registerCommand({ id: 'math:insert', name: 'Insert Math Block' }, () =>
      insert(context, SNIPPET)
    );

    return {
      dispose() {
        remove();
      },
    };
  },
};
