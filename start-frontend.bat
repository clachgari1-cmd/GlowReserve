@echo off
echo ========================================
echo  GlowReserve - Demarrage Frontend
echo ========================================
echo.

cd frontend

echo [1/2] Verification des dependances...
if not exist node_modules (
    echo Installation des dependances...
    npm install
    echo.
)

echo [2/2] Demarrage du serveur Vite...
echo L'application sera accessible sur: http://localhost:5173
echo.
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.

npm run dev

pause
