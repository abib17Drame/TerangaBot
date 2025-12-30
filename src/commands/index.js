/**
 * Gère les commandes commençant par '!'
 * @param {object} sock - La connexion WhatsApp (socket).
 * @param {object} message - Le message reçu.
 * @param {string} command - La commande ('!aide').
 * @param {string[]} args - Les arguments après la commande.
 */
async function handleCommand(sock, message, command, args) {
    const remoteJid = message.key.remoteJid;

    switch (command) {
        case '!aide':
            await sock.sendMessage(remoteJid, { text: "*Commandes Disponibles* :\n\n- *!aide* : Affiche ce message.\n- *!tagall* : Mentionne tout le monde (Groupes seulement)." });
            break;

        case '!tagall':
            //On vérifie si c'est un groupe (termine par @g.us)
            if (!remoteJid.endsWith('@g.us')) {
                await sock.sendMessage(remoteJid, { text: "Cette commande ne fonctionne que dans les groupes." });
                return;
            }

            //On récupère les infos du groupe
            const groupMetadata = await sock.groupMetadata(remoteJid);
            const participants = groupMetadata.participants.map(p => p.id);

            let text = "";
            for (const participant of participants) {
                text += `@${participant.split('@')[0]} `;
            }

            // On envoie le message avec le texte contenant les @ et la liste des mentions
            await sock.sendMessage(remoteJid, {
                text: text,
                mentions: participants
            });
            break;

        default:
            await sock.sendMessage(remoteJid, { text: "Commande inconnue. Tapez *!aide* pour la liste." });
    }
}

module.exports = { handleCommand };
