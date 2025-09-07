const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

let categoryStatuses = {
  AC: { name: 'AC', enabled: true },
  RoomVariety: { name: 'RoomVariety', enabled: true },
  Luxury: { name: 'Luxury', enabled: false },
};

app.put('/api/category-status/:name', (req, res) => {
  const name = req.params.name;
  const enabled = req.body.enabled;
  if (typeof enabled !== 'boolean') {
    return res.status(400).send({ error: 'Enabled must be boolean' });
  }
  if (!categoryStatuses[name]) {
    return res.status(404).send({ error: 'Category not found' });
  }
  categoryStatuses[name].enabled = enabled;
  res.send(categoryStatuses[name]);
});

app.post('/api/category-status', (req, res) => {
  const { name, enabled } = req.body;
  if (typeof name !== 'string' || typeof enabled !== 'boolean') {
    return res.status(400).json({ error: 'Invalid input data' });
  }
  const category = categoryStatuses.find(c => c.name === name);

  if (!category) {
    categoryStatuses.push({ name, enabled });
    console.log(`Added new category: ${name} with enabled = ${enabled}`);
  } else {
    category.enabled = enabled;
    console.log(`Updated category: ${name} to enabled = ${enabled}`);
  }

  res.json({ success: true, name, enabled });
});





app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
