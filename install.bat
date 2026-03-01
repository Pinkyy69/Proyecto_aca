@echo off
echo ========================================
echo IPS ALMA VIDA - Instalacion Automatica
echo ========================================
echo.

echo [OPCION 1] Docker (Recomendado - Facil y rapido)
echo [OPCION 2] MySQL Local (Tradicional)
echo.
set /p choice="Selecciona opcion [1/2]: "

if "%choice%"=="1" goto docker_install
if "%choice%"=="2" goto local_install
echo Opcion invalida
pause
exit /b 1

:docker_install
echo.
echo ========================================
echo INSTALACION CON DOCKER
echo ========================================
echo.
echo [1/5] Verificando Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker no esta instalado
    echo Descarga Docker Desktop desde: https://www.docker.com/products/docker-desktop/
    pause
    exit /b 1
)
echo Docker encontrado!

echo.
echo [2/5] Iniciando contenedores Docker...
docker-compose up -d
if errorlevel 1 (
    echo ERROR: No se pudo iniciar Docker Compose
    pause
    exit /b 1
)

echo.
echo [3/5] Esperando inicializacion de MySQL (30 segundos)...
timeout /t 30 /nobreak >nul

echo.
echo [4/5] Instalando dependencias del BACKEND...
cd backend
call npm install
if not exist .env (
    copy .env.example .env
    echo Archivo .env configurado para Docker
)
cd ..

echo.
echo [5/5] Instalando dependencias del FRONTEND...
cd frontend
call npm install
cd ..

echo.
echo ========================================
echo INSTALACION COMPLETADA CON DOCKER!
echo ========================================
echo.
echo Servicios Docker iniciados:
echo - MySQL:       localhost:3306
echo - phpMyAdmin:  http://localhost:8080
echo.
echo Credenciales MySQL:
echo Usuario: ips_user
echo Password: ips_password
echo.
echo Acceso phpMyAdmin:
echo Usuario: root
echo Password: root123
echo.
echo Ejecuta start.bat para iniciar la aplicacion
echo.
goto end

:local_install
echo.
echo ========================================
echo INSTALACION CON MYSQL LOCAL
echo ========================================
echo.

echo [1/4] Instalando dependencias del BACKEND...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: No se pudieron instalar las dependencias del backend
    pause
    exit /b 1
)

echo.
echo [2/4] Configurando variables de entorno del backend...
if not exist .env (
    copy .env.example .env
    echo.
    echo IMPORTANTE: Debes editar backend\.env y cambiar:
    echo DB_USER=root
    echo DB_PASSWORD=tu_password_mysql
    echo.
    pause
)

echo.
echo [3/4] Instalando dependencias del FRONTEND...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo ERROR: No se pudieron instalar las dependencias del frontend
    pause
    exit /b 1
)

cd ..

echo.
echo [4/4] Instalacion completada!
echo.
echo ========================================
echo PROXIMOS PASOS:
echo ========================================
echo 1. Importar la base de datos:
echo    mysql -u root -p ^< database\ips_alma_vida.sql
echo.
echo 2. Editar backend\.env con tus credenciales de MySQL
echo.
echo 3. Iniciar el sistema con start.bat
echo.

:end
echo ========================================
echo.
pause
