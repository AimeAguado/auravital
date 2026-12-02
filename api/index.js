const handler = require('../server/api');

module.exports = handler;
module.exports.config = { api: { bodyParser: false } };
