
var Module = require('module');
var ProcessUtils = require('../../lib/ProcessUtils');

describe('ProcessUtils checks', function() {
  describe('injectModules', function() {
    it('should ignore @pm2/io loading errors', function() {
      var originalLoad = Module._load;
      var originalPmx = process.env.pmx;

      delete process.env.pmx;
      Module._load = function(request) {
        if (request === '@pm2/io')
          throw new Error('Inspector is not available');
        return originalLoad.apply(this, arguments);
      };

      try {
        ProcessUtils.injectModules();
      } finally {
        Module._load = originalLoad;
        if (originalPmx === undefined)
          delete process.env.pmx;
        else
          process.env.pmx = originalPmx;
      }
    });
  });
});
