@echo off
echo ========================================
echo  GlowReserve - Demarrage Backend
echo ========================================
echo.

cd backend

echo [1/3] Verification de la base de donnees...
if not exist database.sqlite (
    echo Base de donnees non trouvee. Creation...
    C:\xampp\php\php.exe artisan migrate:fresh --seed
    echo.
)

echo [2/3] Demarrage du serveur Laravel...
echo Le serveur sera accessible sur: http://localhost:8000
echo.
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.

C:\xampp\php\php.exe artisan serve

pause
