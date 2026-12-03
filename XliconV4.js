/**
 * EXPLORE-MD command-handler compatibility entry point.
 *
 * The command switch lives in plugins/explore-command-handler.js. Keeping this
 * root module preserves the existing require('../XliconV4') integration used
 * by src/message.js and external tooling.
 */
module.exports = require('./plugins/explore-command-handler');
