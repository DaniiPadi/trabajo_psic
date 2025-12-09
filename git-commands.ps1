# Script para inicializar Git y subir a GitHub
# Ejecuta estos comandos uno por uno en PowerShell

# Paso 1: Navegar al proyecto
cd "c:\Users\danie\OneDrive\Documentos\INSTITUTO SUDAMERICANO\sistema_uni"

# Paso 2: Inicializar Git
git init

# Paso 3: Agregar todos los archivos
git add .

# Paso 4: Verificar archivos agregados
git status

# Paso 5: Hacer el primer commit
git commit -m "Initial commit: Sistema Universitario con NestJS, Prisma 7 y JWT"

# Paso 6: Conectar con GitHub (REEMPLAZA 'tu-usuario' con tu usuario de GitHub)
git remote add origin https://github.com/tu-usuario/sistema-universitario.git

# Paso 7: Renombrar rama a main
git branch -M main

# Paso 8: Subir a GitHub
git push -u origin main

# ============================================
# COMANDOS PARA FUTUROS CAMBIOS
# ============================================

# Ver cambios
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
