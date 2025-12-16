# ETAPA 1: Construcción (Build)
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
# Esto crea la carpeta /app/build con los archivos estáticos HTML/JS
RUN npm run build

# ETAPA 2: Servidor Web (Production)
FROM nginx:alpine

# Copiamos los archivos generados en la etapa anterior a la carpeta de Nginx
COPY --from=build /app/build /usr/share/nginx/html

# Exponemos el puerto 80 (estándar web)
EXPOSE 80

# Arrancamos Nginx
CMD ["nginx", "-g", "daemon off;"]