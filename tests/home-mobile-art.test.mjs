import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
const home=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../css/home-training.css',import.meta.url),'utf8');
for (const [file,width,height] of [['lucky-13-training-mobile.webp',1086,1448],['team-zia-2028.webp',1254,1254]]) {
  const img = home.split('<img src="assets/img/' + file + '"')[1]?.split('>')[0];
  assert.ok(img?.includes('width="' + width + '" height="' + height + '"'), file + ' reserves the correct aspect ratio');
  assert.ok(statSync(new URL('../assets/img/' + file,import.meta.url)).size < 500000, file + ' stays below 500KB');
}

assert.ok(css.includes('.training-home .brand{min-height:44px}'),'Brand has a touch-friendly target');
assert.ok(css.includes('font-size:16px;line-height:1.5'),'Body copy stays readable');
assert.ok(css.includes('.flight-options, .pilot-layout { grid-template-columns:100%; }'),'Phone scenes stack at full width');
assert.ok(css.includes('padding:clamp(22px,6vw,36px) 6vw calc(50vw + 8px)'), 'Reserve the lower half of each scene for the aircraft');
assert.ok(home.includes('Per hour + fuel')&&home.includes('Moriarty'),'Client corrections survive visual polish');
console.log('PASS: portrait phone composition, compact asset, readable type, touch target and retained client corrections');
