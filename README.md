# Au petit village

Application web Angular de présentation de figurines artisanales.

## Technologies
- Angular standalone
- TypeScript
- Angular Router
- RxJS
- Signals
- SCSS
- JSON

## Installation

Prérequis : Node.js et npm.

```bash
npm install
npm start
```

Application : http://localhost:4200

## Compilation

```bash
npm run build
```

## Structure
- core/models : modèles de données
- core/services : accès aux données
- core/store : gestion d'état
- shared/components : composants réutilisables
- shared/pipes : recherche et tri
- features : pages de l'application

## Personnalisation

Logo :
public/assets/images/logo.svg
Dimensions prévues : 153 x 15 pixels.

Favicon :
public/assets/images/favicon.svg
Dimensions prévues : 72 x 72 pixels.

Polices :
public/assets/fonts/BubbleboddyNeue.ttf
public/assets/fonts/Comfortaa-Variable.ttf

Produits :
public/assets/data/products.json

Photographies :
public/assets/images/products/

Le formulaire de contact prépare un email via le logiciel
de messagerie. Aucun serveur d'envoi n'est configuré.

Les personnages et l'univers Astérix sont la propriété
de leurs ayants droit. Projet non affilié officiellement.
