let handlerPromise = null;

function initialize() {
  if (!handlerPromise) {
    handlerPromise = (async () => {
      const { createApp } = require('../backend/main');
      const { app, instance } = await createApp({ serveFrontend: false });
      await app.init();
      return instance;
    })().catch(error => {
      handlerPromise = null;
      throw error;
    });
  }
  return handlerPromise;
}

module.exports = async (req, res) => {
  try {
    const handler = await initialize();
    return handler(req, res);
  } catch (error) {
    console.error('AuraVital init error:', error);
    const message = String(error?.message || error).replace(/mongodb(?:\+srv)?:\/\/[^@/]+@/gi, 'mongodb://***@');
    res.status(500).json({
      error: 'No se pudo inicializar el backend.',
      detail: message,
      stack: String(error?.stack || '').split('\n').slice(0, 5).join('\n'),
    });
  }
};

module.exports.config = { api: { bodyParser: false } };
