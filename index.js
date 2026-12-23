(() => {
  'use strict';
  globalThis.random = (min, max) => Math.random() * (max - min) + min;
})();
