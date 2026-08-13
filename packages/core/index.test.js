import assert from 'node:assert/strict'; import test from 'node:test'; import { fixtureReady } from './index.js'; test('fixture', () => assert.equal(fixtureReady, true));
