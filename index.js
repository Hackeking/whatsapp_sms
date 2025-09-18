const { Client ,LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');

const app = express();
app.use(express.json());


const client = new Client({
    authStrategy: new LocalAuth()   // stores session locally
});


client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
    console.log('Scan this QR with your WhatsApp!');
});

client.on('ready', () => {
    console.log('WhatsApp client is ready!');
});

// API endpoint to send yourself a message
app.post('/send', async (req, res) => {
    const { msg } = req.body;
    try {
        // Replace with your own WhatsApp number
        const chatId = "919490779598@c.us"; // format: countrycode + number + @c.us
        await client.sendMessage(chatId, msg);
        res.json({ success: true, sent: msg });
    } catch (err) {
        res.status(500).json({ error: err.toString() });
    }
});

client.initialize();

app.listen(3000, () => console.log('Express API running on http://localhost:3000'));
