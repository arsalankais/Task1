import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidSectionId,
  normalizeSectionId,
  resolveActiveSection,
  type SectionMetrics,
} from './navigation';
import {NAV_ITEMS, PROFILE, SKILL_CATEGORIES} from '../data/profile';

const SAMPLE_SECTIONS: SectionMetrics[] = [
  {id: 'home', top: 0},
  {id: 'about', top: 760},
  {id: 'skills', top: 1420},
  {id: 'contact', top: 2220},
];

test('keeps strictly the four required main sections', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.id),
    ['home', 'about', 'skills', 'contact']
  );
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['Home', 'About', 'Skills', 'Contact']
  );
});

test('stores exact required personal information and skill counts', () => {
  assert.equal(PROFILE.name, 'Arsalan Kais');
  assert.equal(PROFILE.role, 'Full-Stack Developer');
  assert.equal(PROFILE.email, 'aahmed19426@gmail.com');
  assert.equal(
    PROFILE.gmailComposeUrl,
    'https://mail.google.com/mail/?view=cm&fs=1&to=aahmed19426@gmail.com'
  );
  assert.equal(PROFILE.githubUrl, 'https://github.com/arsalankais');
  assert.equal(PROFILE.linkedinUrl, 'https://www.linkedin.com/in/arsalan-kais-629365376/');
  assert.equal(PROFILE.copyright, '© 2026 Arsalan Kais. All Rights Reserved.');

  assert.equal(SKILL_CATEGORIES.length, 4);
  assert.deepEqual(
    SKILL_CATEGORIES.map((category) => category.items.length),
    [6, 2, 2, 2]
  );
});

test('validates and normalizes section identifiers', () => {
  assert.equal(isValidSectionId('home'), true);
  assert.equal(isValidSectionId('skills'), true);
  assert.equal(isValidSectionId('projects'), false);

  assert.equal(normalizeSectionId('#about'), 'about');
  assert.equal(normalizeSectionId('CONTACT'), 'contact');
  assert.equal(normalizeSectionId('#unknown'), 'home');
  assert.equal(normalizeSectionId(''), 'home');
});

test('resolveActiveSection tracks scroll position accurately', () => {
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 0, 900, 2900), 'home');
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 619, 900, 2900), 'home');
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 620, 900, 2900), 'about');
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 1300, 900, 2900), 'skills');
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 2080, 900, 2900), 'contact');
});

test('resolveActiveSection activates contact near document bottom', () => {
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 1960, 900, 2900), 'contact');
});

test('resolveActiveSection handles empty input and unsorted section arrays', () => {
  assert.equal(resolveActiveSection([], 400, 900, 1000), 'home');
  const shuffled: SectionMetrics[] = [
    {id: 'contact', top: 2220},
    {id: 'home', top: 0},
    {id: 'skills', top: 1420},
    {id: 'about', top: 760},
  ];
  assert.equal(resolveActiveSection(shuffled, 1300, 900, 2900), 'skills');
});
