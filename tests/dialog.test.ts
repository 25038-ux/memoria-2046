import { describe, expect, it } from 'vitest';
import { CATALOGUE } from '../src/domain/catalogue';
import type { Exhibit } from '../src/domain/types';
import { closeOnBackdrop, openExhibitDialog } from '../src/ui/dialog';

function dialogFixture(): HTMLDialogElement {
  const dialog = document.createElement('dialog');
  const content = document.createElement('div');
  content.dataset.dialogContent = '';
  dialog.append(content);
  document.body.append(dialog);
  return dialog;
}

describe('accessible exhibit dialog', () => {
  it('fills and opens a labelled native dialog', () => {
    const dialog = dialogFixture();
    openExhibitDialog(dialog, CATALOGUE[0] as Exhibit);
    expect(dialog.open).toBe(true);
    expect(dialog.getAttribute('aria-labelledby')).toBe('dialog-title');
    expect(dialog.querySelector('#dialog-title')).not.toBeNull();
  });

  it('fails clearly if the dialog structure is broken', () => {
    const dialog = document.createElement('dialog');
    expect(() => openExhibitDialog(dialog, CATALOGUE[0] as Exhibit)).toThrow('Contenu du cartel introuvable');
  });

  it('closes only for a click outside the visible panel', () => {
    const dialog = dialogFixture();
    openExhibitDialog(dialog, CATALOGUE[0] as Exhibit);
    dialog.getBoundingClientRect = () => ({ left: 10, right: 110, top: 10, bottom: 110, width: 100, height: 100, x: 10, y: 10, toJSON: () => ({}) });
    dialog.dispatchEvent(new MouseEvent('click', { clientX: 50, clientY: 50, bubbles: true }));
    closeOnBackdrop(new MouseEvent('click', { clientX: 50, clientY: 50 }));
    expect(dialog.open).toBe(true);
    const outside = new MouseEvent('click', { clientX: 500, clientY: 500 });
    Object.defineProperty(outside, 'currentTarget', { value: dialog });
    Object.defineProperty(outside, 'target', { value: dialog });
    closeOnBackdrop(outside);
    expect(dialog.open).toBe(false);
  });
});
