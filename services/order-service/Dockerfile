# Usamos una imagen ligera de Node
FROM node:18-alpine

# Directorio de trabajo
WORKDIR /app

# Copiamos package.json primero para instalar dependencias
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos todo el código fuente
COPY . .

# Exponemos el puerto 3000 (puerto interno del contenedor)
EXPOSE 3000

# Comando de inicio
CMD ["node", "src/index.js"]