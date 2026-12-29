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
      expect(source.split('<style>')[1]).not.toMatch(/#[0-9a-f]{3,8}\b/i);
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
