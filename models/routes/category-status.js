const express = require('express');
const router = express.Router();


let categoryStatusDB = {
  'Luxury': true,
  'Budget': false,
  'Business': true,
  'Resort': true,
  'Boutique': false,
  'Heritage': false,
  'Airport Hotel': true,
  'Extended Stay': true,
  'Eco Hotel': false,
  'Hostel': false,
  'AC': true,
  'RoomVariety': true
};


router.get('/', (req, res) => {
  const statuses = Object.entries(categoryStatusDB).map(([name, enabled]) => ({ name, enabled }));
  res.json(statuses);
});


router.get('/:name', (req, res) => {
  const name = req.params.name;
  if (name in categoryStatusDB) {
    res.json({ name, enabled: categoryStatusDB[name] });
  } else {
    res.status(404).json({ error: 'Category not found' });
  }
});


router.put('/:name', (req, res) => {
  const name = req.params.name;
  const { enabled } = req.body;

  if (typeof enabled !== 'boolean') {
    return res.status(400).json({ error: '"enabled" must be true or false' });
  }

  if (!(name in categoryStatusDB)) {
    return res.status(404).json({ error: 'Category not found' });
  }

  categoryStatusDB[name] = enabled;
  res.json({ name, enabled });
});

module.exports = router;
