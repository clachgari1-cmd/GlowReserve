# GlowReserve - Guide de Démarrage Complet

## 🚀 Installation et Configuration

### Backend (Laravel)

1. **Installer les dépendances**
   ```bash
   cd backend
   C:\xampp\php\php.exe composer.phar install
   ```

2. **Configurer Google OAuth** (IMPORTANT)
   - Suivez les instructions dans `GOOGLE_OAUTH_SETUP.md`
   - Mettez à jour `.env` avec vos identifiants Google :
     ```
     GOOGLE_CLIENT_ID=votre_client_id
     GOOGLE_CLIENT_SECRET=votre_client_secret
     GOOGLE_REDIRECT_URI=http://localhost:8000/api/auth/google/callback
     ```

3. **Générer la clé d'application**
   ```bash
   C:\xampp\php\php.exe artisan key:generate
   ```

4. **Créer et peupler la base de données**
   ```bash
   C:\xampp\php\php.exe artisan migrate:fresh --seed
   ```

5. **Démarrer le serveur**
   ```bash
   C:\xampp\php\php.exe artisan serve
   ```
   Le backend sera accessible sur `http://localhost:8000`

### Frontend (React + Vite)

1. **Installer les dépendances**
   ```bash
   cd frontend
   npm install
   ```

2. **Démarrer le serveur de développement**
   ```bash
   npm run dev
   ```
   Le frontend sera accessible sur `http://localhost:5173`

## 👥 Comptes de Test

Après avoir exécuté `php artisan db:seed`, vous aurez accès à :

### Client
- **Email:** client@test.com
- **Mot de passe:** password
- **Rôle:** Client (peut réserver des rendez-vous)

### Propriétaire de Salon 1
- **Email:** owner1@test.com
- **Mot de passe:** password
- **Rôle:** Owner (gère 2 salons)

### Propriétaire de Salon 2
- **Email:** owner2@test.com
- **Mot de passe:** password
- **Rôle:** Owner (gère 1 salon)

## 🎯 Fonctionnalités Implémentées

### ✅ Authentification Sécurisée
- [x] Inscription/Connexion par email + mot de passe
- [x] Authentification Google OAuth 2.0
- [x] Gestion des tokens JWT via Laravel Sanctum
- [x] Choix du rôle (Client / Professionnel)
- [x] Stockage sécurisé des tokens
- [x] Auto-login après inscription

### ✅ Pour les Clients

#### Recherche et Découverte
- [x] Page d'accueil avec salons en vedette
- [x] Liste complète des salons avec filtres
- [x] Recherche par nom de salon
- [x] Filtrage par ville
- [x] Page détaillée de chaque salon
- [x] Affichage des services et tarifs
- [x] Système d'avis et notes

#### Réservation
- [x] Processus de réservation en 3 étapes
  1. Choix du service
  2. Sélection de la date et de l'heure
  3. Confirmation et notes
- [x] Vérification de disponibilité en temps réel
- [x] Calcul automatique du prix total
- [x] Récapitulatif avant confirmation

#### Gestion des Rendez-vous
- [x] Tableau de bord "Mes Rendez-vous"
- [x] Visualisation de tous les rendez-vous
- [x] Statuts : En attente, Confirmé, Terminé, Annulé
- [x] Annulation de rendez-vous
- [x] Historique complet

#### Avis et Évaluations
- [x] Laisser un avis après un rendez-vous terminé
- [x] Note de 1 à 5 étoiles
- [x] Commentaire optionnel
- [x] Affichage des avis sur la page salon

### ✅ Pour les Professionnels (Propriétaires de Salons)

#### Dashboard Complet
- [x] Vue d'ensemble avec statistiques
  - Nombre total de rendez-vous
  - Rendez-vous en attente
  - Chiffre d'affaires
- [x] Navigation par onglets (Vue d'ensemble, Services, Rendez-vous)

#### Gestion du Salon
- [x] Création/Modification du profil salon
- [x] Informations : nom, adresse, téléphone, email
- [x] Horaires d'ouverture
- [x] Description

#### Gestion des Services
- [x] Ajout de nouveaux services
- [x] Modification des services existants
- [x] Suppression de services
- [x] Informations : nom, description, prix, durée, catégorie

#### Gestion des Employés
- [x] Ajout d'employés
- [x] Attribution de services aux employés
- [x] Informations : nom, rôle, bio

#### Gestion des Rendez-vous
- [x] Liste de tous les rendez-vous
- [x] Filtrage par statut
- [x] Actions :
  - Confirmer un rendez-vous en attente
  - Refuser un rendez-vous
  - Marquer comme terminé
- [x] Détails complets : client, service, date, prix

## 📁 Structure du Projet

```
salon-booking-platform/
├── backend/                          # API Laravel
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   │   ├── AuthController.php           # Authentification
│   │   │   ├── SalonController.php          # Salons publics
│   │   │   ├── AppointmentController.php    # Réservations
│   │   │   ├── SalonManagementController.php # Gestion salon
│   │   │   └── ReviewController.php         # Avis
│   │   └── Models/
│   │       ├── User.php
│   │       ├── Salon.php
│   │       ├── Service.php
│   │       ├── Employee.php
│   │       ├── Appointment.php
│   │       ├── Review.php
│   │       └── Payment.php
│   ├── database/
│   │   ├── migrations/
│   │   │   ├── 2024_01_01_000000_create_users_table.php
│   │   │   ├── 2024_01_01_000001_create_salons_table.php
│   │   │   ├── 2024_01_01_000002_create_services_table.php
│   │   │   ├── 2024_01_01_000003_create_appointments_table.php
│   │   │   ├── 2024_01_01_000004_create_employees_table.php
│   │   │   ├── 2024_01_01_000005_create_employee_service_table.php
│   │   │   ├── 2024_01_01_000006_create_reviews_table.php
│   │   │   └── 2024_01_01_000007_create_payments_table.php
│   │   └── seeders/
│   │       └── DatabaseSeeder.php
│   ├── routes/api.php
│   └── .env
│
└── frontend/                         # Application React
    ├── src/
    │   ├── contexts/
    │   │   └── AuthContext.jsx              # État d'authentification
    │   ├── pages/
    │   │   ├── AuthPage.jsx                 # Connexion/Inscription
    │   │   ├── AuthCallback.jsx             # Callback OAuth
    │   │   ├── SalonsPage.jsx               # Liste des salons
    │   │   ├── SalonDetailPage.jsx          # Détails salon
    │   │   ├── BookingPage.jsx              # Réservation
    │   │   ├── MyAppointmentsPage.jsx       # Mes RDV (client)
    │   │   └── SalonDashboard.jsx           # Dashboard (pro)
    │   ├── App.jsx                          # Routes principales
    │   ├── index.css                        # Design system
    │   └── main.jsx
    └── package.json
```

## 🔑 API Endpoints

### Authentification (Public)
```
POST   /api/register                    # Inscription
POST   /api/login                       # Connexion
GET    /api/auth/google                 # Redirection Google OAuth
GET    /api/auth/google/callback        # Callback Google
```

### Salons (Public)
```
GET    /api/salons                      # Liste des salons
GET    /api/salons/{slug}               # Détails d'un salon
GET    /api/salons/{id}/reviews         # Avis d'un salon
```

### Client (Authentifié)
```
POST   /api/logout                      # Déconnexion
GET    /api/me                          # Utilisateur connecté
GET    /api/appointments/available-slots # Créneaux disponibles
POST   /api/appointments                # Créer un rendez-vous
GET    /api/my-appointments             # Mes rendez-vous
POST   /api/appointments/{id}/cancel    # Annuler un rendez-vous
POST   /api/reviews                     # Laisser un avis
```

### Professionnel (Authentifié)
```
GET    /api/salon-management/my-salon                    # Mon salon
POST   /api/salon-management/salon                       # Créer/Modifier salon
POST   /api/salon-management/services                    # Ajouter service
PUT    /api/salon-management/services/{id}               # Modifier service
DELETE /api/salon-management/services/{id}               # Supprimer service
POST   /api/salon-management/employees                   # Ajouter employé
GET    /api/salon-management/appointments                # Rendez-vous du salon
PUT    /api/salon-management/appointments/{id}/status    # Modifier statut RDV
```

## 🎨 Design System

### Palette de Couleurs
- **Primary (Terracotta):** `#C17767` - Actions principales
- **Petrol Blue:** `#2C5F6F` - Accents
- **Sage Green:** `#8FA998` - Éléments secondaires
- **Powder Pink:** `#F4E4E0` - Arrière-plans doux

### Typographie
- **Sans-serif:** Inter (texte principal)
- **Serif:** Playfair Display (titres)

### Effets
- **Glassmorphism** sur les cartes
- **Animations fluides** sur les interactions
- **Ombres douces** pour la profondeur
- **Lumières ambiantes** en arrière-plan

## 🔐 Sécurité

- ✅ Tokens JWT via Laravel Sanctum
- ✅ Hachage des mots de passe (bcrypt)
- ✅ Validation des données côté serveur
- ✅ Protection CSRF
- ✅ OAuth 2.0 avec Google (stateless)
- ✅ Vérification des permissions (owner vs client)
- ✅ Sanitization des inputs

## 📝 Prochaines Améliorations Possibles

### Phase 3 - Paiements
- [ ] Intégration Stripe
- [ ] Paiement en ligne sécurisé
- [ ] Historique des paiements
- [ ] Remboursements

### Phase 4 - Notifications
- [ ] Emails de confirmation
- [ ] Rappels de rendez-vous (SMS/Email)
- [ ] Notifications push

### Phase 5 - Fonctionnalités Avancées
- [ ] Programme de fidélité
- [ ] Codes promo
- [ ] Réservation récurrente
- [ ] Chat en direct
- [ ] Application mobile (React Native)

## 🛠️ Technologies Utilisées

**Backend:**
- Laravel 11
- Laravel Sanctum (Auth)
- Laravel Socialite (Google OAuth)
- SQLite (Dev) / PostgreSQL (Prod recommandé)
- PHP 8.2+

**Frontend:**
- React 18
- Vite
- React Router DOM
- Lucide React (Icons)
- Vanilla CSS (Design System)

## 📞 Support

Pour toute question :
- Consultez `implementation_plan.md` pour la roadmap
- Consultez `GOOGLE_OAUTH_SETUP.md` pour la config OAuth
- Vérifiez les logs Laravel : `storage/logs/laravel.log`

## 🎉 Félicitations !

Vous avez maintenant une plateforme de réservation de salon complète et fonctionnelle avec :
- ✅ Authentification sécurisée (Email + Google)
- ✅ Système de réservation intelligent
- ✅ Dashboard professionnel complet
- ✅ Gestion des avis et notes
- ✅ Design premium et responsive
