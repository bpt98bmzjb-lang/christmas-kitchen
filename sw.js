// Only touches its own caches: other apps can share this github.io origin.
const P='xmas-kitchen-',V=P+'7',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const I=[
'https://upload.wikimedia.org/wikipedia/commons/3/38/Caldarroste.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Midsommarmat_2025_08.jpg/960px-Midsommarmat_2025_08.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Classic_Italian_Tiramisu-3_%2829989504485%29.jpg/960px-Classic_Italian_Tiramisu-3_%2829989504485%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Beef_stew_with_potatoes_and_carrots_-_Massachusetts.jpg/960px-Beef_stew_with_potatoes_and_carrots_-_Massachusetts.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Baked_salmon_with_dill_and_lemon.jpg/960px-Baked_salmon_with_dill_and_lemon.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Pappardelle_raw_%281%29.jpg/960px-Pappardelle_raw_%281%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Gingerbread_Cookies_on_Table.jpg/960px-Gingerbread_Cookies_on_Table.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Roast_duck_Entenbraten.JPG/960px-Roast_duck_Entenbraten.JPG',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Gratin_dauphinois.jpg/960px-Gratin_dauphinois.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Green_beans_%285442139400%29.jpg/960px-Green_beans_%285442139400%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Chocolate_mousse_%2816013444604%29.jpg/960px-Chocolate_mousse_%2816013444604%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Turkey_breast_-_December_2025_-_Sarah_Stierch.jpg/960px-Turkey_breast_-_December_2025_-_Sarah_Stierch.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Oven_gloves_in_use.jpg/960px-Oven_gloves_in_use.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Simply_Roasted_Carrots_-_50383130178.jpg/960px-Simply_Roasted_Carrots_-_50383130178.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Roasted_Brussels_Sprouts_with_Kumquats.jpg/960px-Roasted_Brussels_Sprouts_with_Kumquats.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Sticky_toffee_pudding%2C_rum_butterscotch_sauce_and_vanilla_ice_cream_%28v%29_-_Post_House_Cafe%2C_Brighton_2024-01-28.jpg/960px-Sticky_toffee_pudding%2C_rum_butterscotch_sauce_and_vanilla_ice_cream_%28v%29_-_Post_House_Cafe%2C_Brighton_2024-01-28.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Apple_pie_with_Thanksgiving_turkey_crust_motif.jpg/960px-Apple_pie_with_Thanksgiving_turkey_crust_motif.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Apples%2C_Cabbage_and_Radish_Salad_%288493359771%29.jpg/960px-Apples%2C_Cabbage_and_Radish_Salad_%288493359771%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Rupjmaizes_k%C4%81rtojums.jpg/960px-Rupjmaizes_k%C4%81rtojums.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Dish photos: saved for offline use, then served from the cache
const photo=async u=>{const c=await caches.open(V),h=await c.match(u);if(h)return h;const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r.clone());return r};
self.addEventListener('message',e=>{if(e.data==='photos')e.waitUntil(Promise.allSettled(I.map(photo)))});
self.addEventListener('fetch',e=>{if(I.includes(e.request.url))return e.respondWith(photo(e.request.url));if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}).then(r=>r||c.match('./')))))});
