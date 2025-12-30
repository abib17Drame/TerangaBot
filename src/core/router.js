const commandController = require('../commands/index');
const logger = require('../utils/logger');

/**
 * Dirige le message vers le bon endroit (Commande ou IA).
 * @param {object} sock - La connexion WhatsApp.
 * @param {object} message - Le message complet reçu.
 */
async function routeMessage(sock, message) {
    // Si ce n'est pas un message texte, on ignore pour l'instant
    const messageContent = message.message?.conversation || message.message?.extendedTextMessage?.text;
    if (!messageContent) return;

    logger.info(`Message reçu : ${messageContent}`);

    //Si ça commence par '!', c'est une commande
    if (messageContent.startsWith('!')) {
        const [command, ...args] = messageContent.split(' ');
        logger.info(`Commande détectée : ${command}`);
        await commandController.handleCommand(sock, message, command, args);
    }
}

module.exports = { routeMessage };
