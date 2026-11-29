const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

const file = path.join(__dirname, 'servers.json');

function getServers() {
    if (!fs.existsSync(file)) {
        fs.writeFileSync(file, '[]');
    }
    return JSON.parse(fs.readFileSync(file));
}

app.get('/api/status', (req, res) => {
    res.json({ status: 'online' });
});

app.get('/api/servers', (req, res) => {
    res.json(getServers());
});

app.post('/api/servers', (req, res) => {
    const { name, edition } = req.body;

    if (!name || !['Java', 'Bedrock'].includes(edition)) {
        return res.status(400).json({
            error: 'Invalid server information'
        });
    }

    const servers = getServers();

    const server = {
        id: crypto.randomUUID(),
        name,
        edition,
        status: 'Created',
        createdAt: new Date().toISOString()
    };

    servers.push(server);

    fs.writeFileSync(file, JSON.stringify(servers, null, 2));

    res.json(server);
});

app.delete('/api/servers/:id', (req, res) => {
    const servers = getServers();

    const updated = servers.filter(
        server => server.id !== req.params.id
    );

    if (updated.length === servers.length) {
        return res.status(404).json({
            error: 'Server not found'
        });
    }

    fs.writeFileSync(file, JSON.stringify(updated, null, 2));

    res.json({ success: true });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('RORO HOST is running!');
});
