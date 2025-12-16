# Usamos una imagen ligera de Python
FROM python:3.9-slim

# Directorio de trabajo
WORKDIR /app

# Copiamos los requisitos
COPY requirements.txt .

# Instalamos librerías (pika para RabbitMQ)
RUN pip install --no-cache-dir -r requirements.txt

# Copiamos el código
COPY . .

# Comando para iniciar el worker
# Nota: python output suele bufferizarse, -u hace que veas los logs en tiempo real en K8s
CMD ["python", "-u", "src/worker.py"]