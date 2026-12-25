# 🎄 Le quiz de Noël

La télé affiche les questions, chacun répond sur son téléphone en scannant un QR code. 34 questions, 7 manches, environ 30 minutes.

## Mettre en ligne (Netlify)

**Add new site → Import an existing project → GitHub → No-lQuizz**. Pas de commande de build, dossier de publication : la racine.

## Jouer

1. Ouvre le site sur l'ordinateur branché à la télé, puis **Lancer le quiz**.
2. Tout le monde scanne le grand QR code.
3. La personne qui anime scanne le petit : elle joue aussi, avec en plus le bouton pour passer à la suite. On peut aussi avancer avec la barre d'espace de l'ordinateur.

La réponse s'affiche toute seule dès que tout le monde a répondu, ou à la fin du chrono.

**Points** : comme sur Kahoot. Une bonne réponse rapporte de 1 000 points (immédiate) à 500 points (dernière seconde), une mauvaise 0. Pour les nombres, le plus proche garde tous ses points de vitesse, le 2e 70 %, le 3e 40 %. La finale compte double.

Si la page de la télé se ferme, **Reprendre la partie** retrouve les scores.

## Changer les questions

- Pour tout le monde : dans `questions.js`.
- Sur un seul ordinateur : accueil → **Modifier les questions** (photos possibles). La manche « Spécial famille » est vide et attend tes questions ; vide, elle est sautée.

## Sons

Ils viennent du quiz judo : `audio/question-millionaire.mp3` (pendant qu'on attend les réponses), `audio/tous-repondu.mp3` (révélation quand tout le monde a répondu) et `audio/buzzer.mp3` (révélation à la fin du chrono). Pas de musique entre les questions.

Pas de son ? Clique une fois n'importe où sur la page de la télé.
