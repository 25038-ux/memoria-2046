import type { Exhibit } from '../domain/types';
import { exhibitDetail } from './exhibits';

export function openExhibitDialog(dialog: HTMLDialogElement, exhibit: Exhibit): void {
  const content = dialog.querySelector<HTMLElement>('[data-dialog-content]');
  if (!content) throw new Error('Contenu du cartel introuvable');
  content.replaceChildren(exhibitDetail(exhibit));
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  if (!dialog.open) dialog.showModal();
}

export function closeOnBackdrop(event: MouseEvent): void {
  const dialog = event.currentTarget;
  if (!(dialog instanceof HTMLDialogElement) || event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const inside = event.clientX >= bounds.left && event.clientX <= bounds.right
    && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
  if (!inside) dialog.close();
}
