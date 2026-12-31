# DrMad - Application Vue.js

Projet de travaux pratiques réalisé dans le cadre du cours de développement web côté client (Vue.js) à l'IUT.

## Description

Application e-commerce fictive "DrMad" permettant de gérer une boutique de virus. L'application permet l'authentification, la consultation de produits, la gestion d'un panier, la création de commandes et leur paiement.

## Technologies utilisées

- Vue.js 3
- Vue Router 4
- Pinia (gestion d'état)
- Vite (build tool)
- bcryptjs (authentification)

## Installation

Le code se trouve dans le dossier `Bureau/S3/dev web`. Il faut Node.js 20.19 ou plus récent.

```bash
cd "Bureau/S3/dev web"
npm install
```

## Exécution

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## Structure du projet

Dans `Bureau/S3/dev web` :

```
src/
├── main.js                 # Point d'entrée
├── App.vue                 # Composant racine
├── router/                 # Configuration des routes
├── stores/                 # Stores Pinia (shop, bank)
├── services/               # Services de données
├── views/                  # Pages de l'application
├── components/             # Composants réutilisables
└── datasource/             # Données locales
```

## Travaux pratiques

### TP 1 : Structure de base

Objectif : Mettre en place l'architecture de base de l'application.

Réalisations :
- Configuration de Vue Router avec routes de base
- Création des stores Pinia (shop, bank)
- Implémentation des services pour accéder aux données locales
- Création des vues principales (ShopLoginView, VirusesView, BankAccountView)
- Affichage de la liste des virus depuis le store
- Authentification basique
- Affichage du solde et des transactions bancaires

Apprentissages :
- Structure d'une application Vue.js moderne
- Utilisation de Pinia pour la gestion d'état
- Navigation avec Vue Router
- Architecture en couches (composants, services, stores)

### TP 2 : Directives Vue.js

Objectif : Utiliser les directives de base de Vue.js pour améliorer l'interface.

Réalisations :
- Affichage des transactions avec v-for et formatage de date
- Filtres interactifs avec v-model (prix, nom, stock)
- Rendu conditionnel avec v-if pour activer/désactiver les filtres
- Filtrage multi-critères combinant plusieurs filtres
- Validation du format de compte bancaire avec regex
- Désactivation des boutons selon la validité des données
- Gestion des états d'erreur dans le store
- Réinitialisation automatique du store lors de la saisie

Apprentissages :
- Utilisation des directives v-for, v-model, v-if
- Création de computed properties pour les filtres
- Validation de formulaires
- Gestion réactive de l'état

### TP 3 : Composition de composants

Objectif : Créer des composants réutilisables avec props et événements.

Réalisations :
- Composant NavBar avec props et événements pour la navigation
- Composant CheckedList réutilisable avec cases à cocher et boutons
- Intégration de CheckedList dans VirusesView
- Gestion des sélections persistantes avec conversion d'index
- Nettoyage automatique des sélections hors liste filtrée

Apprentissages :
- Communication entre composants (props, événements)
- Création de composants réutilisables
- Gestion de l'état local vs état global
- Utilisation de watch pour réagir aux changements

### TP 4 : Boutique complète

Objectif : Implémenter une boutique fonctionnelle avec panier et commandes.

Réalisations :
- Authentification sécurisée avec bcrypt
- Routes imbriquées pour la structure de boutique
- NavBar dynamique selon l'état de connexion
- Composant CheckedList amélioré avec champ quantité
- Gestion complète du panier (ajout, suppression, vidage)
- Création de commandes avec calcul des promotions
- Système de paiement de commandes
- Gestion des commandes (liste, annulation, paiement)
- Persistance du panier dans la source locale

Apprentissages :
- Authentification sécurisée
- Gestion d'un panier complexe
- Calcul de promotions
- Workflow complet e-commerce
- Routes imbriquées avec Vue Router
- Communication entre composants complexes

## Fonctionnalités principales

### Authentification
- Connexion avec login/mot de passe
- Vérification du mot de passe avec bcrypt
- Gestion de session utilisateur

### Boutique
- Consultation de la liste des produits
- Filtrage par prix, nom et stock
- Affichage des promotions
- Ajout au panier avec quantité
- Gestion du panier (modification, suppression)
- Calcul automatique du total avec promotions

### Commandes
- Création de commande depuis le panier
- Liste des commandes de l'utilisateur
- Paiement de commandes
- Annulation de commandes en attente

### Compte bancaire
- Consultation du solde
- Affichage des transactions
- Validation du format de compte
- Gestion des erreurs

## Données de test

Utilisateurs disponibles :
- Login: `drmad` / Password: `drmad`
- Login: `tester` / Password: `tester`

## Architecture

L'application suit une architecture en couches :

1. **Vues** : Composants de page qui affichent l'interface
2. **Composants** : Composants réutilisables (NavBar, CheckedList, etc.)
3. **Stores** : Gestion d'état centralisée avec Pinia
4. **Services** : Logique métier et accès aux données
5. **Source locale** : Données simulées en mémoire

## Format de données

Toutes les réponses suivent le format standardisé :
```javascript
{
  error: 0,        // 0 = succès, >0 = erreur
  status: 200,     // Code HTTP
  data: { ... }    // Données ou message d'erreur
}
```

## Build pour production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

## Auteur

Projet réalisé dans le cadre des travaux pratiques de développement web côté client à l'IUT.
