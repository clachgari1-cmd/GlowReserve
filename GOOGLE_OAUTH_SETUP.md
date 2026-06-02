# GlowReserve - Configuration Google OAuth

## Étapes pour configurer Google OAuth

### 1. Créer un projet Google Cloud
1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un nouveau projet ou sélectionnez un projet existant
3. Activez l'API "Google+ API" ou "Google Identity"

### 2. Créer des identifiants OAuth 2.0
1. Dans le menu, allez dans **APIs & Services** > **Credentials**
2. Cliquez sur **Create Credentials** > **OAuth client ID**
3. Sélectionnez **Web application**
4. Configurez les URIs autorisés :
   - **Authorized JavaScript origins**: `http://localhost:5173`, `http://localhost:8000`
   - **Authorized redirect URIs**: `http://localhost:8000/api/auth/google/callback`

### 3. Copier les identifiants
Après création, vous obtiendrez :
- **Client ID** : `xxxxx.apps.googleusercontent.com`
- **Client Secret** : `GOCSPX-xxxxx`

### 4. Mettre à jour le fichier `.env`
Remplacez dans `backend/.env` :
```env
GOOGLE_CLIENT_ID=votre_client_id_ici
GOOGLE_CLIENT_SECRET=votre_client_secret_ici
```

### 5. Tester l'authentification
1. Démarrez le backend : `php artisan serve`
2. Démarrez le frontend : `npm run dev`
3. Accédez à `/auth` et cliquez sur "Continuer avec Google"

## Sécurité en Production
- Ajoutez vos domaines de production dans les URIs autorisés
- Utilisez HTTPS obligatoirement
- Stockez les secrets dans des variables d'environnement sécurisées
