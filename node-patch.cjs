const util = require('node:util');
const orig = util.styleText;
if (orig) {
  util.styleText = function (format, text) {
    if (Array.isArray(format)) {
      return format.reduce((acc, f) => orig(f, acc), text);
    }
    return orig(format, text);
  };
}
