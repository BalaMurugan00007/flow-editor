const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// ===== Connect to questions DB =====
const questionsDb = new sqlite3.Database('./questions.db');
questionsDb.serialize(() => {
  questionsDb.run(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      fields INTEGER,
      lastModified TEXT
    )
  `);

  questionsDb.run(`
    CREATE TABLE IF NOT EXISTS recent_activity (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      action TEXT,
      form TEXT,
      timestamp TEXT
    )
  `);
});

// ===== Connect to flow_editor DB =====
const flowDbPath = path.join(__dirname, 'flow_editor.db');
const flowDb = new sqlite3.Database(flowDbPath);
flowDb.serialize(() => {
  flowDb.run(`
    CREATE TABLE IF NOT EXISTS flows (
      questionId INTEGER PRIMARY KEY,
      nodes TEXT NOT NULL,
      edges TEXT NOT NULL,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

// ========================
// 🔹 QUESTION ROUTES
// ========================

// Get all questions
app.get('/questions', (req, res) => {
  questionsDb.all('SELECT * FROM questions', [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

// Add a question
app.post('/questions', (req, res) => {
  const { title, description, fields, lastModified } = req.body;
  const timestamp = lastModified || new Date().toISOString();
  questionsDb.run(
    'INSERT INTO questions (title, description, fields, lastModified) VALUES (?, ?, ?, ?)',
    [title, description, fields, timestamp],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });

      // Log activity
      questionsDb.run(
        'INSERT INTO recent_activity (action, form, timestamp) VALUES (?, ?, ?)',
        ['Created new form', title, timestamp]
      );

      res.json({
        id: this.lastID,
        title,
        description,
        fields,
        lastModified: timestamp,
      });
    }
  );
});

// Update a question
app.put('/questions/:id', (req, res) => {
  const { title, description, fields, lastModified } = req.body;
  questionsDb.run(
    'UPDATE questions SET title=?, description=?, fields=?, lastModified=? WHERE id=?',
    [title, description, fields, lastModified, req.params.id],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });

      // Log activity
      questionsDb.run(
        'INSERT INTO recent_activity (action, form, timestamp) VALUES (?, ?, ?)',
        ['Updated form', title, lastModified || new Date().toISOString()]
      );

      res.json({ changes: this.changes });
    }
  );
});

// Delete a question
app.delete('/questions/:id', (req, res) => {
  const questionId = req.params.id;
  questionsDb.get('SELECT title FROM questions WHERE id=?', [questionId], (err, row) => {
    const formTitle = row ? row.title : `Form ${questionId}`;

    questionsDb.run(
      'DELETE FROM questions WHERE id=?',
      [questionId],
      function (err) {
        if (err) return res.status(400).json({ error: err.message });

        // Log activity
        questionsDb.run(
          'INSERT INTO recent_activity (action, form, timestamp) VALUES (?, ?, ?)',
          ['Deleted form', formTitle, new Date().toISOString()]
        );

        res.json({ deleted: this.changes });
      }
    );
  });
});

// ========================
// 🔹 FLOW EDITOR ROUTES
// ========================

// Get flow for a specific question
app.get('/flows/:questionId', (req, res) => {
  const id = req.params.questionId;
  flowDb.get('SELECT nodes, edges FROM flows WHERE questionId = ?', [id], (err, row) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!row) return res.json({ nodes: [], edges: [] });
    res.json({
      nodes: JSON.parse(row.nodes || '[]'),
      edges: JSON.parse(row.edges || '[]'),
    });
  });
});

// Save or update flow for a specific question
app.post('/flows/:questionId', (req, res) => {
  const id = req.params.questionId;
  const { nodes, edges } = req.body;
  const updatedAt = new Date().toISOString();

  const flow = {
    nodes: JSON.stringify(nodes || []),
    edges: JSON.stringify(edges || []),
  };

  flowDb.run(
    `
      INSERT INTO flows (questionId, nodes, edges, updatedAt)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(questionId) DO UPDATE SET
        nodes=excluded.nodes,
        edges=excluded.edges,
        updatedAt=excluded.updatedAt
    `,
    [id, flow.nodes, flow.edges, updatedAt],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: 'Flow saved successfully', updatedAt });
    }
  );
});

// ========================
// 🔹 RECENT ACTIVITY ROUTE
// ========================

app.get('/activity', (req, res) => {
  questionsDb.all('SELECT * FROM recent_activity ORDER BY timestamp DESC LIMIT 10', [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

// ========================
// 🔸 START SERVER
// ========================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`\u2728 Server started at http://localhost:${PORT}`);
});
