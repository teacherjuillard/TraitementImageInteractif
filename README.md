# Traitement d'Image - Application Web Pédagogique

## Description
Cette application web interactive permet d'explorer et de comprendre différentes techniques de traitement d'image. Elle propose 5 modules distincts démontrant des concepts fondamentaux du traitement d'image numérique. A destination de mes élèves de gymnase/lycée en cours d'informatique. A intégrer en iframe sur un site avec des instructions plus guidées.

## Disclaimer 
Vibe codée avec Copilot et Claude Sonnet.

## Fonctionnalités

### 1. Filtre RGB
- Modification des composantes Rouge, Vert et Bleu d'une image
- Visualisation en temps réel des changements
- Interface intuitive avec curseurs
- Formule : `Pixel_modifié = (R + r, G + g, B + b)`

### 2. Combinaison Linéaire
- Matrice de transformation RGB 3x3
- Préréglages inclus :
  - Image originale
  - Niveau de gris
  - Inversion de couleurs
- Formules matricielles personnalisables

### 3. Matrice de Convolution
- Filtre de convolution 3x3 configurable
- Option de normalisation
- Préréglages :
  - Original
  - Flou
  - Netteté
  - Relief

### 4. Détection de Bords Horizontal
- Version simplifiée de détection de contours
- Configuration à 3 coefficients (gauche, centre, droite)
- Visualisation des changements d'intensité horizontaux

### 5. Matrice de Sobel
- Détection de contours avancée
- Matrice 3x3 entièrement configurable
- Préréglages pour détection horizontale et verticale

## Technologies Utilisées
- HTML5
- CSS3
- JavaScript (Vanilla)
- Canvas API
- Copilot et Claude Sonnet 3.5 pour le developpement

## Utilisation
J'ai gardé le tout assez minimaliste pour permettre un intégration simple en <iframe>, profitez en !

- Accédez à la page d'accueil via `index.html`
- Naviguez entre les différents modules via le menu
- Chaque module propose :
  - Une image source (aléatoire via picsum.photos)
  - Des contrôles interactifs
  - Une visualisation en temps réel des modifications
  - Une comparaison avec l'image originale

## Licence
[CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/)
