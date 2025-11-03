const express = require('express');
const app = express();
const PORT = 3000;
const db = require('./models');
app.use(express.json());
app.use(express.urlencoded({ 
    extended: true 
}));



db.sequelize.sync()
  .then(() => {
    console.log('Database synced successfully');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => console.error('Failed to sync database:', err));

app.post('/buku', async (req, res) => {
    const data = req.body;
    try {
        const buku = await db.buku.create(data);
        res.send(buku);
    } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
}
});

app.get('/buku', async (req, res) => {
    try {
        const buku = await db.buku.findAll();
        res.send(buku);
    } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
}
});

app.put('/buku/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;

    try {
        const buku = await db.buku.findByPk(id);
        if (!buku) {
            return res.status(404).send({ message: 'buku not found' });
        }

        await buku.update(data);
        res.send({ message: 'buku updated successfully', buku });
    } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
}
});

app.delete('/buku/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const buku = await db.buku.findByPk(id);
        if (!buku) {
            return res.status(404).send({ message: 'buku not found' });
        }

        await buku.destroy();
        res.send({ message: 'buku deleted successfully' });
    } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
}
});