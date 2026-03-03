// Repulls all cards currently in cards-data.json by their existing IDs
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, 'src', 'cards-data.json');

async function main() {
  const existing = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  const ids = existing.map(c => c.id);
  console.log(`Repulling ${ids.length} cards...`);

  const results = [];
  for (const id of ids) {
    try {
      const output = execSync(`node puppeteer-scrape-card.js ${id}`, { encoding: 'utf8', timeout: 30000 });
      const card = JSON.parse(output);
      if (card && card.name && card.name.trim() !== '') {
        results.push(card);
        console.log(`✓ ${id}: ${card.name}`);
      } else {
        console.log(`✗ ${id}: Empty result — keeping original`);
        const orig = existing.find(c => c.id === id);
        if (orig) results.push(orig);
      }
    } catch (e) {
      console.log(`✗ ${id}: Error — keeping original (${e.message.split('\n')[0]})`);
      const orig = existing.find(c => c.id === id);
      if (orig) results.push(orig);
    }
    await new Promise(r => setTimeout(r, 400));
  }

  fs.writeFileSync(DATA_PATH, JSON.stringify(results, null, 2));
  console.log(`\nDone. ${results.length} cards written to cards-data.json`);
}

main().catch(console.error);
