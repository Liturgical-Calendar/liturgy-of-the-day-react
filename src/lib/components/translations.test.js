import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Keeps the translation files in step with the code, in place of an extraction tool.
// Every key the component looks up must exist in every language, and no language may keep a key nothing uses.
// An empty value means "not translated yet": the component then falls back to English.

const LIB = join(import.meta.dirname, '..');
const LOCALES = join(import.meta.dirname, 'locales');

const sourceFiles = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  if (statSync(path).isDirectory()) {
    return name === 'locales' || name.startsWith('__') ? [] : sourceFiles(path);
  }
  return /\.(js|jsx)$/.test(name) && !/\.test\.(js|jsx)$/.test(name) ? [path] : [];
});

// The first argument of every t(...) call: a whole quoted string, or else the text up to the first comma or parenthesis.
const callArguments = (source) =>
  [...source.matchAll(/(?<![\w.$])t\s*\(\s*(?:(['"])((?:\\.|(?!\1)[^\\])*)\1|([^,)]*?))\s*[,)]/g)]
    .map((m) => (m[1] ? m[1] + m[2] + m[1] : m[3]));
const firstArguments = sourceFiles(LIB).flatMap((file) =>
  callArguments(readFileSync(file, 'utf8')).map((arg) => ({ file, arg })));
const literal = (arg) => /^(['"])(.*)\1$/s.exec(arg)?.[2];

const usedKeys = [...new Set(firstArguments.map(({ arg }) => literal(arg)).filter((key) => key !== undefined))].sort();
const languages = readdirSync(LOCALES).sort();
const translations = Object.fromEntries(languages.map((lng) =>
  [lng, JSON.parse(readFileSync(join(LOCALES, lng, 'translation.json'), 'utf8'))]));
const placeholders = (text) => [...text.matchAll(/\{\{\s*([\w.]+)[^}]*\}\}/g)].map((m) => m[1]).sort();

describe('finding t() calls', () => {
  it.each([
    ["t('or')", ["'or'"]],
    ["t ('spaced')", ["'spaced'"]],
    ["t( \"double\" )", ['"double"']],
    ["t('a, b', { x })", ["'a, b'"]],
    ["t('a) b')", ["'a) b'"]],
    ["t (key)", ['key']],
    ["t(`tpl`)", ['`tpl`']],
    ["x.t('no'); split('no'); $t('no'); at('no')", []],
  ])('reads %s', (source, expected) => {
    expect(callArguments(source)).toEqual(expected);
  });
});

describe('translations', () => {
  it('finds the t() calls it checks', () => {
    expect(usedKeys).toContain('Liturgy-of-the-Day');
  });

  it('looks up only literal keys, so that every key can be checked', () => {
    expect(firstArguments.filter(({ arg }) => literal(arg) === undefined)).toEqual([]);
  });

  it('has every key the code uses, and only those, in English', () => {
    expect(Object.keys(translations.en).sort()).toEqual(usedKeys);
  });

  it.each(languages)('has the same keys in %s as in English', (lng) => {
    expect(Object.keys(translations[lng]).sort()).toEqual(Object.keys(translations.en).sort());
  });

  it('has no empty English text', () => {
    expect(Object.entries(translations.en).filter(([, text]) => text.trim() === '')).toEqual([]);
  });

  it.each(languages)('keeps the English placeholders in every %s translation', (lng) => {
    const mismatched = Object.entries(translations[lng])
      .filter(([key, text]) => text !== '' && placeholders(text).join() !== placeholders(translations.en[key]).join());
    expect(mismatched).toEqual([]);
  });
});
