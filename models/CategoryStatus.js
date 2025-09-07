const CategoryStatus = require('./models/CategoryStatus');


app.get('/api/category-status', async (req, res) => {
  try {
    const statuses = await CategoryStatus.find();
    res.json(statuses);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch category statuses', error: err });
  }
});

app.post('/api/category-status', async (req, res) => {
  const { categoryName, enabled } = req.body;
  try {
    const status = await CategoryStatus.findOneAndUpdate(
      { categoryName },
      { enabled, updatedAt: new Date() },
      { new: true, upsert: true }
    );
    res.json({ message: 'Status updated', status });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status', detail: err });
  }
});
