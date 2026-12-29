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
