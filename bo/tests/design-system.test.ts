import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { adminProfileCopy } from './profile';
import { documentationCopy } from './documentation';
import { invitationCopy } from './invitations';

describe('Admins native BO design system', () => {
  for (const route of ['admins', 'profile', 'documentation']) {
    it('uses native composition on ' + route, () => {
      const source = readFileSync(new URL('./routes/' + route + '/+page.svelte', import.meta.url), 'utf8');
      expect(source).toContain('bo-panel');
      expect(source).toContain('bo-stack');
      const styles = source.split('<style>')[1];
      expect(styles).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      if (route !== 'documentation') {
        expect(source).toContain('bo-form');
        expect(source).toContain('bo-label');
        expect(source).toMatch(/<input\s+class="bo-control"/);
        expect(styles).not.toContain('var(--bo-control-height)');
      }
    });
  }
});

describe('Admins native BO copy', () => {
  for (const copy of [adminProfileCopy, documentationCopy, invitationCopy]) {
    it('keeps FR and EN keys aligned and falls back to English', () => {
      expect(Object.keys(copy('fr')).sort()).toEqual(Object.keys(copy('en')).sort());
      expect(copy('zz')).toEqual(copy('en'));
    });
  }
});

describe('admins BO page hierarchy', () => {
  for (const route of ["admins","documentation","profile"]) {
    it('uses the host page hierarchy on ' + route, () => {
      const page = readFileSync(new URL('./routes/' + route + '/+page.svelte', import.meta.url), 'utf8');
      expect(page).toMatch(/class="[^"]*\bbo-page\b/);
      expect(page).toContain('bo-page-heading');
      expect(page).toMatch(/<h1\s+class="bo-page-title"/);
      expect(page).toMatch(/<p\s+class="bo-page-description"/);
      expect(page).not.toMatch(/max-width:\s*(?:1160|1200|1400|1440)px/);
      if (route === 'documentation') expect(page).toContain('bo-page-wide');
      else expect(page).not.toContain('bo-page-wide');
    });
  }
});
