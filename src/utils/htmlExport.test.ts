import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildIframeEmbedSnippet,
  buildStandalonePortfolioHtml,
  escapeHtml,
} from './htmlExport';

test('escapeHtml neutralizes HTML injection characters', () => {
  assert.equal(escapeHtml(`<script>"a'&b"</script>`), '&lt;script&gt;&quot;a&#39;&amp;b&quot;&lt;/script&gt;');
});

test('buildIframeEmbedSnippet uses safe https URL and rejects javascript URLs', () => {
  const safe = buildIframeEmbedSnippet('https://example.com/portfolio');
  assert.match(safe, /src="https:\/\/example\.com\/portfolio"/);

  const blocked = buildIframeEmbedSnippet('javascript:alert(1)');
  assert.doesNotMatch(blocked, /javascript:/);
  assert.match(blocked, /src="https:\/\/ais-pre-/);
});

test('buildStandalonePortfolioHtml emits full CMT3222 portfolio and respects embedded assets', () => {
  const html = buildStandalonePortfolioHtml({
    baseUrl: 'https://example.com',
    videoUrl: 'https://youtu.be/demo',
    embeddedAssets: {
      '/assets/portfolio/a3-final.png': 'data:image/png;base64,AAAA',
    },
  });

  assert.match(html, /<!doctype html>/);
  assert.match(html, /Muhammad Nazri bin Mohd Bostaman/);
  assert.match(html, /C25A3257/);
  assert.match(html, /Assignment 2 Rubric/);
  assert.match(html, /Scoring Form for Final Presentation/);
  assert.match(html, /data:image\/png;base64,AAAA/);
  assert.match(html, /https:\/\/youtu\.be\/demo/);
});
