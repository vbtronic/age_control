const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 6710;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/license', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(__dirname, 'LICENSE'));
});

app.listen(PORT, () => {
  console.log('');
  console.log('  🛡️  Age Verification Demo');
  console.log('');
  console.log(`  Home:     http://localhost:${PORT}`);
  console.log(`  Issuer:   http://localhost:${PORT}/issue.html`);
  console.log(`  Verifier: http://localhost:${PORT}/verify.html`);
  console.log('');
});
