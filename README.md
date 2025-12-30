# 🤖 TerangaBot

**TerangaBot** est un assistant WhatsApp intelligent et robuste, conçu pour faciliter la gestion de groupes et offrir des utilitaires pratiques. Il est construit sur [Node.js](https://nodejs.org/) et utilise la puissante librairie [@whiskeysockets/baileys](https://github.com/WhiskeySockets/Baileys).

## Fonctionnalités Principales

*   **Gestion de Groupe** :
    *   `!tagall` : Permet aux administrateurs de mentionner tous les membres d'un groupe en un seul message
*   **📡 Système Robuste** :
    *   **Anti-Flood** : Protection automatique contre le spam (limite de 5 messages/10s).
    *   **Reconnexion Auto** : Le bot gère automatiquement les pertes de connexion et redémarre si nécessaire.
    *   **Logs Détaillés** : Suivi précis des activités et erreurs pour un débogage facile.
    *   **Docker Ready** : Déploiement facile et isolé via Docker.


## Installation & Déploiement

### Option 1 : Via Docker (Recommandé)
C'est la méthode la plus simple

1.  **Prérequis :** Avoir Docker et Docker Compose installés.
2.  **Lancer le bot :**
    ```bash
    docker-compose up -d
    ```
3.  **Scanner le QR Code :**
    Affichez les logs pour voir le code à scanner avec votre application WhatsApp :
    ```bash
    docker-compose logs -f
    ```
    *(Faites `Ctrl+C` pour quitter les logs une fois connecté. Le bot continue de tourner).*

4.  **Arrêter le bot :**
    ```bash
    docker-compose down
    ```

### Option 2 : Installation Locale (Développement)

1.  **Prérequis :** Node.js v20+ installé.
2.  **Installer les dépendances :**
    ```bash
    npm install
    ```
3.  **Lancer le bot :**
    ```bash
    node index.js   
    ```

## Structure du Projet

```
TerangaBot/
├── src/
│   ├── commands/       # Gestionnaires des commandes (!aide, !tagall...)
│   ├── core/           # Cœur du bot (Listener, Router, Connexion Baileys)
│   ├── security/       # Modules de sécurité (Anti-Flood...)
│   └── utils/          # Utilitaires (Logger...)
├── logs/               # Fichiers de logs (erreurs, infos)
├── docker-compose.yml  # Configuration de déploiement Docker
└── index.js            # Point d'entrée de l'application
```

---

## Commandes

| Commande | Description | Permission |
| :--- | :--- | :--- |
| `!aide` | Affiche la liste des commandes disponibles. | Tout le monde |
| `!tagall` | Mentionne tous les membres du groupe. | Admins seulement (à implémenter) |

---

## ⚠️ Avertissement (Disclaimer)

**L'utilisation de ce bot se fait à vos propres risques.**

WhatsApp interdit l'utilisation de bots ou de scripts automatisés non officiels dans ses conditions d'utilisation. L'utilisation de ce projet peut entraîner un bannissement temporaire ou définitif de votre compte WhatsApp(Numero. kone gaayi ndank rek niou dem  ).

---