# 🔧 Guide de Dépannage - Erreur d'Inscription

## ✅ Corrections Apportées

J'ai corrigé plusieurs problèmes potentiels dans le système d'inscription :

### 1. **Amélioration de la Gestion des Erreurs Backend**
- ✅ Ajout de try-catch dans le contrôleur d'authentification
- ✅ Retour d'erreurs structurées (format Laravel standard)
- ✅ Messages d'erreur plus explicites
- ✅ Ajout de `email_verified_at` lors de l'inscription

### 2. **Amélioration de la Gestion des Erreurs Frontend**
- ✅ Validation côté client (vérification que les mots de passe correspondent)
- ✅ Affichage correct des erreurs Laravel (format tableau)
- ✅ Messages d'erreur pour tous les champs (name, email, password, password_confirmation)

---

## 🧪 Comment Tester l'Inscription

### Étape 1: Démarrer les Serveurs

**Backend:**
```bash
cd backend
C:\xampp\php\php.exe artisan serve
```
Le serveur devrait démarrer sur `http://localhost:8000`

**Frontend:**
```bash
cd frontend
npm run dev
```
Le serveur devrait démarrer sur `http://localhost:5173`

### Étape 2: Tester l'Inscription

1. Ouvrez votre navigateur sur `http://localhost:5173`
2. Cliquez sur "S'inscrire" ou allez sur `/auth`
3. Cliquez sur "Créer un compte" (en bas)
4. Remplissez le formulaire :
   - **Nom complet:** Votre nom
   - **Email:** test@example.com
   - **Mot de passe:** password123 (minimum 8 caractères)
   - **Confirmer le mot de passe:** password123 (doit être identique)
   - **Type de compte:** Client ou Professionnel

5. Cliquez sur "Créer mon compte"

---

## ❌ Erreurs Possibles et Solutions

### Erreur 1: "Les mots de passe ne correspondent pas"
**Cause:** Les deux champs de mot de passe ne sont pas identiques  
**Solution:** Assurez-vous que "Mot de passe" et "Confirmer le mot de passe" sont identiques

### Erreur 2: "The password field confirmation does not match"
**Cause:** Validation Laravel - les mots de passe ne correspondent pas  
**Solution:** Vérifiez que vous avez bien rempli les deux champs avec le même mot de passe

### Erreur 3: "The email has already been taken"
**Cause:** Un compte existe déjà avec cet email  
**Solution:** 
- Utilisez un autre email
- OU connectez-vous avec cet email
- OU réinitialisez la base de données : `php artisan migrate:fresh --seed`

### Erreur 4: "The password must be at least 8 characters"
**Cause:** Le mot de passe est trop court  
**Solution:** Utilisez un mot de passe d'au moins 8 caractères

### Erreur 5: "SQLSTATE[HY000]: General error: 1 no such table: users"
**Cause:** La base de données n'a pas été migrée  
**Solution:**
```bash
cd backend
C:\xampp\php\php.exe artisan migrate:fresh --seed
```

### Erreur 6: "Connection refused" ou "Network Error"
**Cause:** Le serveur backend n'est pas démarré  
**Solution:**
```bash
cd backend
C:\xampp\php\php.exe artisan serve
```

---

## 🔍 Vérifications à Faire

### 1. Vérifier que la Base de Données Existe
```bash
cd backend
dir database.sqlite
```
Si le fichier n'existe pas :
```bash
C:\xampp\php\php.exe artisan migrate:fresh --seed
```

### 2. Vérifier les Routes API
Testez avec curl ou Postman :
```bash
curl http://localhost:8000/api/register -X POST -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"password123\",\"password_confirmation\":\"password123\",\"role\":\"client\"}"
```

### 3. Vérifier les Logs Laravel
Si une erreur persiste, consultez :
```
backend/storage/logs/laravel.log
```

### 4. Vérifier la Console du Navigateur
Ouvrez la console développeur (F12) et regardez les erreurs réseau

---

## ✅ Validation des Champs

Le formulaire d'inscription valide :

| Champ | Règles |
|-------|--------|
| **Nom** | Requis, maximum 255 caractères |
| **Email** | Requis, format email valide, unique dans la base |
| **Mot de passe** | Requis, minimum 8 caractères |
| **Confirmation** | Doit correspondre au mot de passe |
| **Rôle** | Optionnel, "client" ou "owner" (par défaut: "client") |

---

## 🎯 Test Rapide

Pour tester rapidement, utilisez ces données :

```
Nom: Jean Dupont
Email: jean.dupont@test.com
Mot de passe: password123
Confirmer: password123
Type: Client
```

---

## 🔄 Réinitialiser Complètement

Si rien ne fonctionne, réinitialisez tout :

```bash
# Backend
cd backend
C:\xampp\php\php.exe artisan migrate:fresh --seed
C:\xampp\php\php.exe artisan serve

# Frontend (dans un nouveau terminal)
cd frontend
npm run dev
```

Puis testez à nouveau l'inscription.

---

## 📞 Besoin d'Aide ?

Si l'erreur persiste :

1. **Copiez le message d'erreur exact** affiché dans le navigateur
2. **Vérifiez la console du navigateur** (F12 → Console)
3. **Vérifiez les logs Laravel** (`backend/storage/logs/laravel.log`)
4. **Partagez ces informations** pour un diagnostic plus précis

---

## ✨ Fonctionnalités de Sécurité

Le système d'inscription inclut :

- ✅ Validation côté client ET serveur
- ✅ Hachage sécurisé des mots de passe (bcrypt)
- ✅ Vérification d'unicité de l'email
- ✅ Tokens JWT pour l'authentification
- ✅ Protection CSRF
- ✅ Sanitization des inputs

---

## 🎉 Après l'Inscription Réussie

Une fois inscrit avec succès :

1. Vous serez **automatiquement connecté**
2. Vous serez **redirigé vers la page d'accueil**
3. Votre nom apparaîtra dans la barre de navigation
4. Vous aurez accès aux fonctionnalités selon votre rôle :
   - **Client:** Réserver des rendez-vous, voir "Mes RDV"
   - **Professionnel:** Accéder au Dashboard, gérer votre salon

---

## 📝 Comptes de Test Disponibles

Si vous voulez tester sans créer de compte :

```
Client:
Email: client@test.com
Mot de passe: password

Propriétaire 1:
Email: owner1@test.com
Mot de passe: password

Propriétaire 2:
Email: owner2@test.com
Mot de passe: password
```
