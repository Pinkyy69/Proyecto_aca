@echo off
echo ========================================
echo IPS ALMA VIDA - Iniciando Sistema
echo ========================================
echo.

echo Iniciando Backend (Express.js)...
start "IPS Backend" cmd /k "cd backend && npm run dev"

timeout /t 5 /nobreak > nul

echo.
echo Iniciando Frontend (React)...
start "IPS Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo Sistema iniciado correctamente!
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Presiona cualquier tecla para cerrar esta ventana
echo (Las otras ventanas seguiran abiertas)
echo ========================================
pause > nul
