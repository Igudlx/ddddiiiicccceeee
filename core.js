// This is your REAL logic. It never gets committed to git as-is —
// only the obfuscated build output (public/payload/core.js) does.
// Runs already injected into the page, same as any userscript body.

(function () {
  'use strict';

  console.log('Steal a Brainrot payload loaded');

  // TODO: your actual logic goes here.
  // Example of talking to the Firebase RTDB via GM_xmlhttpRequest
  // (GM_* functions are available here too, since this still executes
  // in the userscript's privileged context):
  //
  // GM_xmlhttpRequest({
  //   method: 'GET',
  //   url: 'https://dice-ramp-keys-default-rtdb.firebaseio.com/some/path.json',
  //   onload: function (res) {
  //     const data = JSON.parse(res.responseText);
  //     console.log(data);
  //   }
  // });

})();
