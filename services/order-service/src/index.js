const express = require('express');
const amqp = require('amqplib');
const app = express();
app.use(express.json());

// Conexión a RabbitMQ (Nombre del servicio en K8s)
const RABBIT_URL = process.env.RABBIT_URL || 'amqp://user:password@rabbitmq-service:5672';
let channel = null;

async function connectRabbit() {
    try {
        const connection = await amqp.connect(RABBIT_URL);
        channel = await connection.createChannel();
        await channel.assertQueue('orders_queue');
        console.log("Conectado a RabbitMQ");
    } catch (error) {
        console.log("Reintentando conexión a RabbitMQ en 5s...");
        setTimeout(connectRabbit, 5000);
    }
}
connectRabbit();

app.post('/buy', (req, res) => {
    const order = req.body;
    if (!channel) return res.status(500).json({ error: "Cola no lista" });

    // Enviar mensaje
    channel.sendToQueue('orders_queue', Buffer.from(JSON.stringify(order)));
    console.log(`Pedido recibido: ${JSON.stringify(order)}`);
    
    res.json({ status: "Pedido en proceso", details: order });
});

app.get('/health', (req, res) => res.send('Order Service OK'));

app.listen(3000, () => console.log('Order Service escuchando en puerto 3000'));