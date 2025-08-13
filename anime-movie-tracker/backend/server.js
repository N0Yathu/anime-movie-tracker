const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const User = require('./models/User');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://127.0.0.1:27017/animeMovieTracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

let cachedTrending = null;
let cacheTime = null;

app.get('/', (req, res) => {
  res.send('Anime/Movie Tracker Backend API');
});

app.get('/api/trending', (req, res) => {
  const now = Date.now();
  if (cachedTrending && (now - cacheTime) < 3600000) {
    return res.json(cachedTrending);
  }
  const trendingData = [
    { id: '1', title: 'Naruto', type: 'Anime' },
    { id: '2', title: 'Inception', type: 'Movie' },
    { id: '3', title: 'Attack on Titan', type: 'Anime' }
  ];
  cachedTrending = trendingData;
  cacheTime = now;
  res.json(trendingData);
});

app.get('/api/search', (req, res) => {
  const query = req.query.query || '';
  const dummyResults = [
    { id: '1', title: 'Naruto', type: 'Anime' },
    { id: '2', title: 'Inception', type: 'Movie' },
    { id: '3', title: 'Attack on Titan', type: 'Anime' },
  ].filter(item => item.title.toLowerCase().includes(query.toLowerCase()));
  res.json(dummyResults);
});

app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email already exists' });
    const user = new User({ username, email, password, watchlist: { wantToWatch: [], watching: [], completed: [] }, reviews: [] });
    await user.save();
    res.json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    res.json({ message: 'Login successful', userId: user._id });
  } catch {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/user/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch {
    res.status(500).json({ error: 'User fetch failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
