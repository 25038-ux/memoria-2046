import { describe, expect, it } from 'vitest';
import { element, externalLink, requireElement } from '../src/ui/dom';

describe('safe DOM helpers', () => {
  it('creates typed elements with content and children', () => {
    const node = element('section', { className: 'room', id: 'room', text: 'Salle' }, [element('span', { text: 'A' }), 'B']);
    expect(node.id).toBe('room');
    expect(node.className).toBe('room');
    expect(node.textContent).toBe('SalleAB');
    expect(element('p').textContent).toBe('');
  });

  it('isolates external links from the opener', () => {
    const link = externalLink('Source', 'https://example.com');
    expect(link.target).toBe('_blank');
    expect(link.rel).toBe('noopener noreferrer');
    expect(link.href).toBe('https://example.com/');
  });

  it('finds required elements and fails clearly when absent', () => {
    document.body.append(element('div', { id: 'required' }));
    expect(requireElement('required').id).toBe('required');
    expect(() => requireElement('absent')).toThrow('Élément requis introuvable : absent');
  });
});
