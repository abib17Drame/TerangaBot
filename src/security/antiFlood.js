//On stocke l'activité des utilisateurs ici
const userActivity = new Map();

//Configuration : Max 5 messages en 10 secondes
const LIMIT_MESSAGES = 5;
const TIME_WINDOW = 10000; //10000 ms =10 secondes
const BAN_TIME = 60000; //60000 ms =1 minute de pause forcée

/**
 * Vérifie si l'utilisateur envoie trop de messages.
 * @param {string} userId - L'identifiant de l'utilisateur (numéro de téléphone).
 * @returns {boolean} 
 */
function isFlooding(userId) {
    const now = Date.now();

    //Si on ne connaît pas encore cet utilisateur, on l'ajoute
    if (!userActivity.has(userId)) {
        userActivity.set(userId, {
            count: 1,
            lastMessage: now,
            bannedUntil: 0
        });
        return false;
    }

    const userData = userActivity.get(userId);

    if (now < userData.bannedUntil) {
        return true;
    }

    //Si la fenêtre de temps est passée, on remet le compteur à zéro
    if (now - userData.lastMessage > TIME_WINDOW) {
        userData.count = 1;
        userData.lastMessage = now;
        userData.bannedUntil = 0; //On s'assure qu'il n'est plus banni
        return false;
    }

    //Sinon, on augmente son compteur de messages
    userData.count++;
    userData.lastMessage = now;

    if (userData.count > LIMIT_MESSAGES) {
        userData.bannedUntil = now + BAN_TIME;
        return true;
    }

    return false;
}

module.exports = { isFlooding };
