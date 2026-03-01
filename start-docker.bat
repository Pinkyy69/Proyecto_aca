@echo off
echo ========================================
echo IPS ALMA VIDA - Inicio con Docker
echo ========================================
echo.

echo [1/3] Verificando Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker no esta instalado
    echo Instala Docker Desktop desde: https://www.docker.com/products/docker-desktop/
    pause
    exit /b 1
)

echo [2/3] Iniciando contenedores Docker...
docker-compose up -d
if errorlevel 1 (
    echo ERROR: No se pudo iniciar Docker Compose
    echo Verifica que Docker Desktop este ejecutandose
    pause
    exit /b 1
)

echo.
echo Esperando que MySQL este listo (15 segundos)...
timeout /t 15 /nobreak >nul

echo.
echo [3/3] Iniciando aplicacion...
echo.
echo Servicios Docker:
echo - MySQL:      localhost:3306 (ips_user / ips_password)
echo - phpMyAdmin: http://localhost:8080 (root / root123)
echo.

start "IPS ALMA VIDA - Backend" cmd /k "cd /d %~dp0backend && npm run dev"
timeout /t 3 /nobreak >nul
start "IPS ALMA VIDA - Frontend" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo ========================================
echo APLICACION INICIADA
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000 (se abrira automaticamente)
echo.
echo Para detener Docker: docker-compose stop
echo Para ver logs: docker-compose logs -f
echo.
echo Credenciales de acceso:
echo Email:    admin@ipsalmavida.com
echo Password: admin123
echo ========================================
