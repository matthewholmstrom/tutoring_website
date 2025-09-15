const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const bodyParser = require('body-parser');
const path = require('path'); // For working with file paths

const app = express();
const port = 4000;

// Replace with your MongoDB Atlas connection string
const uri = 'mongodb+srv://:@cluster0.tupjdua.mongodb.net/';
const client = new MongoClient(uri);

// Middleware
app.use(bodyParser.urlencoded({ extended: true })); // Handle form submissions
app.use(bodyParser.json()); // Handle JSON data in requests
app.use(express.static('public')); // Serve static HTML and CSS files

// Connect to MongoDB Atlas
async function connectToDatabase() {
  try {
    await client.connect();
    console.log('Connected to MongoDB Atlas');
  } catch (err) {
    console.error('Error connecting to MongoDB Atlas:', err);
    throw err; // Exit process if connection fails
  }
}

connectToDatabase();

// Routes


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html')); // Serve index.html as homepage


});



app.post('/tutoring', (req, res) => {
  console.log(req.body);



  const name = req.body.name;
  const email = req.body.email;
  const clas = req.body.clas;
  const time = req.body.time;
  const where = req.body.where;
  const extra_info = req.body.extra_info;

  res.send(`
    <h1>We have received your request for tutoring</h1>
    <h2> Hello ${name}. <br> Thank you for requesting
    tutoring from one of our staff members. A member from <br>
    our team will email you at ${email} as soon as possible.
    If you have any questions, you can email us at valhalla_tutoring_service88384@valhalla.edu </h2>
  `);

});







// CREATE - Insert a new document
app.post('/items', async (req, res) => {
  const name = req.body.name;
  const course = req.body.course;
  const time = req.body.time;
  const description = req.body.description;

  if (!name || !course || !time || !description) {
    return res.status(400).json({ error: 'Name, class, time, and description are required.' });
  }

  try {
    const database = client.db('mydatabase');
    const collection = database.collection('items');
    const result = await collection.insertOne({ name, course, time, description });
    res.status(201).json({ message: 'Item created', id: result.insertedId });
  } catch (err) {
    console.error('Error creating item:', err);
    res.status(500).json({ error: 'Failed to create item.' });
  }
});

// READ - Get all documents
app.get('/items', async (req, res) => {
  try {
    const database = client.db('mydatabase');
    const collection = database.collection('items');
    const items = await collection.find({}).toArray();
    res.json(items);
  } catch (err) {
    console.error('Error fetching items:', err);
    res.status(500).json({ error: 'Failed to fetch items.' });
  }
});

// READ - Get a single document by ID
app.get('/items/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const database = client.db('mydatabase');
    const collection = database.collection('items');
    const item = await collection.findOne({ _id: new ObjectId(id) });
    if (!item) {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.json(item);
  } catch (err) {
    console.error('Error fetching item by ID:', err);
    res.status(500).json({ error: 'Failed to fetch item.' });
  }
});

// UPDATE - Update a document by ID
app.put('/items/:id', async (req, res) => {
  const { id } = req.params;
  const name = req.body.name;
  const course = req.body.course;
  const time = req.body.time;
  const description = req.body.description;


  if (!name || !course || !time || !description) {
    return res.status(400).json({ error: 'Name, class, time and description are required for update.' });
  }

  try {
    const database = client.db('mydatabase');
    const collection = database.collection('items');
    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { name, course, time, description } }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.json({ message: 'Item updated successfully.' });
  } catch (err) {
    console.error('Error updating item:', err);
    res.status(500).json({ error: 'Failed to update item.' });
  }
});

// DELETE - Delete a document by ID
app.delete('/items/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const database = client.db('mydatabase');
    const collection = database.collection('items');
    const result = await collection.deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.json({ message: 'Item deleted successfully.' });
  } catch (err) {
    console.error('Error deleting item:', err);
    res.status(500).json({ error: 'Failed to delete item.' });
  }
});


app.get('/reviews', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'reviews.html')); // Serve index.html as homepage


});


app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

















