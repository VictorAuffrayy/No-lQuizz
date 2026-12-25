# 🎄 Le quiz de Noël

La télé affiche les questions, chacun répond sur son téléphone en scannant un QR code. 34 questions, 7 manches, environ 30 minutes.

## Mettre en ligne (Netlify)

**Add new site → Import an existing project → GitHub → No-lQuizz**. Pas de commande de build, dossier de publication : la racine.

## Jouer

1. Ouvre le site sur l'ordinateur branché à la télé, puis **Lancer le quiz**.
2. Tout le monde scanne le grand QR code.
3. La personne qui anime scanne le petit : elle joue aussi, avec en plus le bouton pour passer à la suite. On peut aussi avancer avec la barre d'espace de l'ordinateur.

La réponse s'affiche toute seule dès que tout le monde a répondu, ou à la fin du chrono.

**Points** : 100 par bonne réponse, plus jusqu'à 50 selon la vitesse. Pour les nombres, les trois plus proches marquent 150, 100 et 50. La finale compte double.

Si la page de la télé se ferme, **Reprendre la partie** retrouve les scores.

## Changer les questions

- Pour tout le monde : dans `questions.js`.
- Sur un seul ordinateur : accueil → **Modifier les questions** (photos possibles). La manche « Spécial famille » est vide et attend tes questions ; vide, elle est sautée.

## Sons

`audio/buzzer.mp3` (fin du chrono) et `audio/tous-repondu.mp3` (tout le monde a répondu) viennent du quiz judo. Il n'y a pas de musique.
