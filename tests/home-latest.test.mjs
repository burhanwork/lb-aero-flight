import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const racing = readFileSync(new URL('../racing.html', import.meta.url), 'utf8');
assert.ok(home.includes('href="/racing/"'));
assert.ok(home.includes('class="flight-options"'));
assert.ok(home.indexOf('class="flight-options"') < home.indexOf('id="training"'));
assert.ok(home.indexOf('id="race-pilot"') > home.indexOf('id="training"'));
assert.equal((home.match(/href="#race-pilot"/g) || []).length, 2, 'Navigation and hero link to the pilot search');
const search = home.split('id="race-pilot"')[1].split('</section>')[0];
for (const phrase of ['2028 National Championship Air Races', 'Roswell, New Mexico', 'Flight training in Moriarty', 'Candidate evaluation and test rides', 'Race qualification required', 'tel:+13014378728', 'href="assets/img/team-zia-2028-flyer.jpg"']) {
  assert.ok(search.includes(phrase), phrase);
}
for (const subject of ['race pilot inquiry', 'partnership inquiry']) {
  assert.ok(search.includes('mailto:F16weav@gmail.com?subject=' + encodeURIComponent('2028 Team Zia ' + subject)));
}
assert.ok(home.indexOf('id="training"') < home.indexOf('class="training-team"'));
assert.ok(!home.includes('Two operational L-29 jets'));
for (const match of home.matchAll(/href="\/racing\/#([^" ]+)"/g)) {
  assert.ok(racing.includes(`id="${match[1]}"`), `Working racing anchor: ${match[1]}`);
}
for (const match of home.matchAll(/src="(assets\/[^"?]+)(?:\?[^\"]*)?"/g)) {
  assert.ok(existsSync(new URL('../' + match[1], import.meta.url)), `Existing asset: ${match[1]}`);
}
assert.equal((racing.match(/class="btn btn-outline race-film-download"/g) || []).length, 6);
console.log('PASS: training homepage section order, retained race program, valid destinations/assets, six video downloads');
