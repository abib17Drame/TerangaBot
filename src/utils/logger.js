const pino = require('pino');
const path = require('path');

//Création du logger pour enregistrer les événements
const logger = pino(
    {
        level: 'info', //Niveau de détail (info, warn, error)
    },
    pino.transport({
        targets: [
            {
                target: 'pino-pretty', //Pour un affichage joli dans la console
                options: {
                    colorize: true,
                    translateTime: 'SYS:standard',
                },
            },
            {
                target: 'pino/file', //Pour enregistrer dans un fichier
                options: {
                    destination: path.join(__dirname, '../../logs/error.log'),
                    mkdir: true,
                },
            },
        ],
    })
);

//On exporte le logger pour l'utiliser ailleurs
module.exports = logger;
