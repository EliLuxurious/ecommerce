# E-commerce Cloud Native ☁️

Este proyecto es una plataforma de comercio electrónico basada en una arquitectura de microservicios, diseñada para ser desplegada en un clúster de Kubernetes (AWS EKS).

## 🏗️ Arquitectura

El sistema está compuesto por los siguientes servicios desacoplados:

* **Frontend**: Aplicación React (SPA) servida por Nginx.
* **Auth Service**: Servicio de autenticación (Node.js).
* **Order Service**: Gestión de pedidos y compras (Node.js).
* **Product Service**: Catálogo de productos (Node.js).
* **Inventory Service**: Worker en Python para procesamiento asíncrono de inventario (RabbitMQ).

```mermaid
graph TD
    User((Usuario)) -->|Navegador| FE[Frontend React]
    FE -->|HTTP POST| OS[Order Service]
    OS -->|1. Crea Mensaje| RMQ[(RabbitMQ)]
    RMQ -->|2. Consume Mensaje| IS[Inventory Worker]
```

## 🚀 Prerrequisitos

*   Docker
*   Kubernetes CLI (`kubectl`)
*   AWS CLI (Configurado con `aws configure`)
*   Terraform

## 🛠️ Construcción e Instalación

### 1. Crear Infraestructura en AWS (Terraform)

Antes de nada, debemos crear la red y el clúster.

```bash
cd infrastructure/terraform
terraform init
terraform apply --auto-approve
```

Espera unos 15 minutos. Al finalizar, conecta tu consola local al clúster:

```bash
aws eks update-kubeconfig --region us-east-1 --name curso-cluster
```

### 2. Construir Imágenes Docker

Debes construir las imágenes para cada servicio. Asegúrate de reemplazar TU_USUARIO_DOCKER con tu usuario real de Docker Hub.

```bash
# Volver a la raíz
cd ../../

# Frontend
docker build -t TU_USUARIO_DOCKER/frontend:latest ./frontend

# Auth Service
docker build -t TU_USUARIO_DOCKER/auth-service:latest ./services/auth-service

# Order Service
docker build -t TU_USUARIO_DOCKER/order-service:latest ./services/order-service

# Product Service
docker build -t TU_USUARIO_DOCKER/product-service:latest ./services/product-service

# Inventory Service
docker build -t TU_USUARIO_DOCKER/inventory-service:latest ./services/inventory-service
```

### 3. Subir Imágenes (Obligatorio para AWS)

Para que AWS pueda descargar tu código, debe estar en un registro público:

```bash
docker login
docker push TU_USUARIO_DOCKER/frontend:latest
docker push TU_USUARIO_DOCKER/auth-service:latest
docker push TU_USUARIO_DOCKER/order-service:latest
docker push TU_USUARIO_DOCKER/product-service:latest
docker push TU_USUARIO_DOCKER/inventory-service:latest
```

### 4. Despliegue en Kubernetes

Asegúrate de que los archivos en infrastructure/k8s/ tengan el nombre de imagen correcto (tu usuario).

```bash
kubectl apply -f infrastructure/k8s/
```

## 🌐 Acceso a la Aplicación (Demo)

Como configuramos Load Balancers en AWS, obtendrás IPs públicas, pero usaremos un túnel para facilitar la conexión del código.

### Obtener URL del Frontend:

```bash
kubectl get services
```

Copia la EXTERNAL-IP del servicio frontend y ábrela en tu navegador.

### Activar el Backend (Túnel)

El código de React intenta conectarse a localhost:8080 (hardcoded para la demo). Para que funcione el botón "Comprar", ejecuta esto en una terminal aparte:

```bash
kubectl port-forward svc/order-service 8080:80
```

## ⚠️ DESTRUCCIÓN DE RECURSOS (IMPORTANTE)

Para evitar cargos en AWS al terminar tu prueba, ejecuta estos comandos en orden:

### Eliminar Balanceadores de Carga:

```bash
kubectl delete -f infrastructure/k8s/
```

### Destruir Infraestructura:

```bash
cd infrastructure/terraform
terraform destroy --auto-approve
```