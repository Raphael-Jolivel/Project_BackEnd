# 📝 Project_BackEnd — Architecture DAO & Sécurité JWT

Bienvenue sur **Project_BackEnd**, une API **Node.js** robuste dédiée à la gestion d’articles.  
Ce projet met en œuvre :

- Le **Design Pattern DAO** (Data Access Object) pour l’abstraction des données
- Une gestion de logs avancée avec **Winston**
- Des **tests unitaires** automatisés avec **Jest**
- Une **sécurisation via JWT (JSON Web Token)**

---

## 🚀 Démarrer le projet

### ⚙️ Prérequis

- [Node.js](https://nodejs.org/) (version LTS recommandée) et **npm** installés sur votre machine
- Une instance **MySQL** ou **MongoDB** *(optionnel si vous utilisez le mode Mock)*

---

### 🧩 Installation et démarrage

```bash
git clone https://github.com/Raphael-Jolivel/Project_BackEnd.git
cd Project_BackEnd
npm install
```
Avant de lancer l’application, créez un fichier **.env** à la racine (voir section [Configuration](#⚙️-configuration-env)).

## ▶️ Démarrage

Pour démarrer l’API :

```bash
node src/app.js
```
L’API sera disponible à l’adresse : 👉 http://localhost:3000

## 🧪 Tests

Pour lancer la suite de tests unitaires (Jest) :

```bash
npm test
```
💡 Les tests utilisent automatiquement un DAO Mock afin de garantir la non-régression sans dépendance à une base de données.

## ⚙️ Configuration (.env)

Le projet repose sur des variables d’environnement pour la gestion de la base de données et du jeton JWT.

PORT=3000

JWT_SECRET="votre_cle_secrete"
# Modes disponibles : "sequelize" | "mongodb" | "mock"
BDD_MODE="sequelize"

BDD_MODE="mongodb"

BDD_MODE="mock"


---

## 🗂️ Structure du projet

```text
src/
 ┣ dao/             → Abstraction des données (Sequelize, Mongoose, Mock)
 ┣ middlewares/     → Middleware d’authentification JWT
 ┣ routes/          → Points d’entrée de l’API & protection des routes
 ┣ services/        → Logique métier & gestion des logs (Winston)
 ┗ app.js           → Point d’entrée principal de l’application
tests/              → Tests unitaires gérés avec Jest
```
## 🏷️ Fonctionnalités clés

### 👤 Authentification JWT

Sécurisation des accès pour les actions sensibles.  
**Route :** `POST /login`  
**Compte de test :** `admin@test.com` | `password123`

Un token est généré lors de la connexion et doit être passé dans le header :  
`Authorization: Bearer <token>`  
pour pouvoir :
- Créer un article
- Modifier un article
- Supprimer un article

---

### 📰 Gestion des articles

- Liste complète des articles via `GET /articles`.
- Consultation détaillée via l’UID.
- Persistance des données au choix : **MySQL**, **MongoDB** ou **stockage en mémoire (Mock)**.

---

### 🛠️ Outils & Qualité

- **Logs Winston** : Traçabilité complète de chaque requête et des erreurs serveur.
- **DAO Factory** : Architecture flexible permettant de changer de base de données sans modifier le code métier.  

---
👑 Auteur

Projet réalisé par Raphaël JOLIVEL-SAVAGE