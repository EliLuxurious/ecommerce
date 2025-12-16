import pika, json, time, os, sys

# Configuración
RABBIT_HOST = os.getenv('RABBIT_HOST', 'rabbitmq-service')
RABBIT_USER = os.getenv('RABBIT_USER', 'user')
RABBIT_PASS = os.getenv('RABBIT_PASS', 'password')

def main():
    print(f"Intentando conectar a {RABBIT_HOST}...")
    credentials = pika.PlainCredentials(RABBIT_USER, RABBIT_PASS)
    parameters = pika.ConnectionParameters(host=RABBIT_HOST, credentials=credentials)
    
    connection = None
    while connection is None:
        try:
            connection = pika.BlockingConnection(parameters)
        except Exception as e:
            print("Esperando a RabbitMQ... (5s)")
            time.sleep(5)

    channel = connection.channel()
    channel.queue_declare(queue='orders_queue')

    def callback(ch, method, properties, body):
        order = json.loads(body)
        print(f" [x] Procesando inventario para pedido ID: {order.get('id', 'N/A')}")
        time.sleep(2) # Simular proceso pesado
        print(" [v] Stock actualizado. Email enviado (Simulado).")

    channel.basic_consume(queue='orders_queue', on_message_callback=callback, auto_ack=True)
    print(' [*] Worker de Inventario esperando mensajes...')
    channel.start_consuming()

if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        print('Interrumpido')
        sys.exit(0)