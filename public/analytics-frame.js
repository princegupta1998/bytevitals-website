// Keep gtag's arguments, plain objects, dates and queue in the tag's own window.
// The parent supplies only consented, sanitized commands. Loading this file alone
// never loads Google or starts collection.
if (window.parent !== window) {
  window.dataLayer = [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.byteVitalsCommand = function (command) {
    window.gtag(...structuredClone(command));
  };
}
