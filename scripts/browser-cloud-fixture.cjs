'use strict';
// Deliberately only for isolated browser fixtures. Real cloud persistence remains untouched.
// Legacy key names are kept here solely for assertions in historical synthetic browser tests.
const cloudFixture = `'use strict';
if(location.hostname!=='127.0.0.1'&&location.hostname!=='localhost')throw Error('QA fixture must be loopback-only');
const qaStorageKey=()=>activeProfile==='marina'?'speakbase.v1':'speakbase.v1.vladlen';
try{const raw=localStorage.getItem(qaStorageKey());if(raw)db={...db,...JSON.parse(raw)};}catch(e){throw Error('Synthetic fixture cannot load: '+e.message)}
persist=function(){localStorage.setItem(qaStorageKey(),JSON.stringify(db))};
document.querySelectorAll('[inert]').forEach(e=>e.inert=false);
render();persist();
`;
module.exports={cloudFixture};
