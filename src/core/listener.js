const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const logger = require('../utils/logger');
const { isFlooding } = require('../security/antiFlood');
const { routeMessage } = require('./router');
const qrcode = require('qrcode-terminal');

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');

    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: false,
        connectTimeoutMs: 60000,
        defaultQueryTimeoutMs: 60000,
        keepAliveIntervalMs: 10000,
        emitOwnEvents: true,
        retryRequestDelayMs: 250,
        browser: ["Ubuntu", "Chrome", "20.0.04"],
    });

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
            logger.info("QR Code reçu ! Génération de l'image...");
            qrcode.generate(qr, { small: true });
            console.log("\nSi le QR Code ne s'affiche pas, voici le code brut à copier dans un générateur : " + qr + "\n");
        }

        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect.error)?.output?.statusCode !== DisconnectReason.loggedOut;
            logger.error(`Connexion fermée due à : ${lastDisconnect.error}, reconnexion : ${shouldReconnect}`);

            if (shouldReconnect) {
                startBot();
            }
        } else if (connection === 'open') {
            logger.info('Connexion ouverte avec succès !');
        }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async ({ messages, type }) => {
        if (type === 'notify') {
            for (const msg of messages) {
                const remoteJid = msg.key.remoteJid;

                //Debug log (simplifié)
                logger.info(`DEBUG: Message reçu de ${remoteJid}. fromMe=${msg.key.fromMe}`);

                //On ignore les messages venant de nous-mêmes
                if (msg.key.fromMe) {
                    continue;
                }

                //Vérification Anti-Flood
                if (isFlooding(remoteJid)) {
                    logger.warn(`Anti-Flood activé pour ${remoteJid}. Message ignoré.`);
                    return;
                }

                //On passe le message au routeur
                routeMessage(sock, msg);
            }
        }
    });
}

module.exports = { startBot };
