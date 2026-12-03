import { ROOM_LABELS } from '../domain/catalogue';
import type { Exhibit, Manifesto } from '../domain/types';
import { manifestoText } from '../domain/manifesto';
import { element, externalLink } from './dom';

function eraBadge(exhibit: Exhibit): HTMLElement {
  const documented = exhibit.era === 'documente';
  return element('span', {
    className: `badge ${documented ? 'badge--documented' : 'badge--projection'}`,
    text: documented ? 'Archive vérifiée' : 'Fiction spéculative',
  });
}

function exhibitMedia(exhibit: Exhibit): HTMLElement {
  if (!exhibit.image) {
    return element('div', {
      className: `exhibit__abstract exhibit__abstract--${exhibit.room}`,
      text: String(exhibit.year),
    });
  }
  const image = element('img', { className: 'exhibit__image' });
  image.src = exhibit.image.src;
  image.alt = exhibit.image.alt;
  image.loading = 'lazy';
  image.width = 1280;
  image.height = 960;
  return element('div', { className: 'exhibit__media' }, [image]);
}

export function exhibitCard(exhibit: Exhibit, onOpen: (exhibit: Exhibit) => void): HTMLElement {
  const openButton = element('button', { className: 'exhibit__open', text: 'Lire le cartel' });
  openButton.type = 'button';
  openButton.setAttribute('aria-label', `Lire le cartel : ${exhibit.title}, ${exhibit.year}`);
  openButton.addEventListener('click', () => onOpen(exhibit));
  const article = element('article', { className: `exhibit exhibit--${exhibit.room}`, id: `carte-${exhibit.id}` }, [
    exhibitMedia(exhibit),
    element('div', { className: 'exhibit__body' }, [
      element('div', { className: 'exhibit__meta' }, [
        element('span', { className: 'exhibit__year', text: String(exhibit.year) }),
        eraBadge(exhibit),
      ]),
      element('p', { className: 'exhibit__eyebrow', text: exhibit.eyebrow }),
      element('h3', { className: 'exhibit__title', text: exhibit.title }),
      element('p', { className: 'exhibit__summary', text: exhibit.summary }),
      element('div', { className: 'exhibit__footer' }, [
        element('span', { className: 'exhibit__room', text: ROOM_LABELS[exhibit.room] }),
        openButton,
      ]),
    ]),
  ]);
  article.dataset.era = exhibit.era;
  return article;
}

export function renderExhibits(
  container: HTMLElement,
  exhibits: readonly Exhibit[],
  onOpen: (exhibit: Exhibit) => void,
): void {
  if (exhibits.length === 0) {
    container.replaceChildren(element('div', { className: 'empty-state' }, [
      element('p', { className: 'empty-state__number', text: '∅' }),
      element('h3', { text: 'Aucune trace sur cette fréquence.' }),
      element('p', { text: 'Essayez un autre mot ou réinitialisez les filtres pour rouvrir toutes les salles.' }),
    ]));
    return;
  }
  container.replaceChildren(...exhibits.map((exhibit) => exhibitCard(exhibit, onOpen)));
}

export function exhibitDetail(exhibit: Exhibit): DocumentFragment {
  const fragment = document.createDocumentFragment();
  fragment.append(
    element('div', { className: 'detail__meta' }, [
      element('span', { className: 'detail__year', text: String(exhibit.year) }),
      eraBadge(exhibit),
    ]),
    element('p', { className: 'detail__eyebrow', text: exhibit.eyebrow }),
    element('h2', { className: 'detail__title', text: exhibit.title, id: 'dialog-title' }),
    element('p', { className: 'detail__lead', text: exhibit.summary }),
  );
  if (exhibit.image) {
    const image = element('img', { className: 'detail__image' });
    image.src = exhibit.image.src;
    image.alt = exhibit.image.alt;
    fragment.append(
      element('figure', { className: 'detail__figure' }, [
        image,
        element('figcaption', {}, [
          `${exhibit.image.credit} · ${exhibit.image.license} · `,
          externalLink('Notice de l’image', exhibit.image.source),
        ]),
      ]),
    );
  }
  fragment.append(
    element('div', { className: 'detail__story' }, [
      element('h3', { text: 'Ce qui s’est passé' }),
      element('p', { text: exhibit.story }),
      element('h3', { text: exhibit.era === 'documente' ? 'Pourquoi cela reste' : 'Le choix à écrire' }),
      element('p', { text: exhibit.legacy }),
    ]),
  );
  if (exhibit.source) fragment.append(externalLink(exhibit.source.label, exhibit.source.url, 'source-link source-link--primary'));
  return fragment;
}

export function renderManifesto(container: HTMLElement, manifesto: Manifesto): void {
  container.replaceChildren(
    element('span', { className: 'manifesto__kicker', text: 'Votre cartel pour demain' }),
    element('blockquote', { className: 'manifesto__text', text: manifestoText(manifesto) }),
  );
}
