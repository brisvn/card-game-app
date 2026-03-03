// Usage: node puppeteer-scrape-batch.js <startId> <endId>
const puppeteer = require('puppeteer');
const fs = require('fs');

async function scrapeCard(cardId, page) {
  const url = `https://uvsultra.online/showcard.php?id=${cardId}`;
  await page.goto(url, { waitUntil: 'networkidle2' });
  return await page.evaluate((cardId) => {
    const name = document.querySelector('h1')?.innerText.trim() || '';
    const setMatch = document.body.innerText.match(/Set \d+ - [^#\n]+/);
    const set = setMatch ? setMatch[0].trim() : '';
    const rarityMatch = document.body.innerText.match(/Common|Uncommon|Rare|Legendary/i);
    const rarity = rarityMatch ? rarityMatch[0].toLowerCase() : '';
    const typeMatch = document.body.innerText.match(/Attack|Foundation|Character|Action|Asset|Backup|Token/i);
    const type = typeMatch ? typeMatch[0] : '';
    const difficultyMatch = document.body.innerText.match(/Difficulty\s*:\s*(\d+)/i);
    const difficulty = difficultyMatch ? parseInt(difficultyMatch[1]) : 0;
    const controlMatch = document.body.innerText.match(/Control\s*:\s*(\d+)/i);
    const control = controlMatch ? parseInt(controlMatch[1]) : 0;
    const blockMatch = document.body.innerText.match(/Block\s*:\s*([+-]?\d+)\s*(high|mid|low)?/i);
    const block = blockMatch ? parseInt(blockMatch[1]) : 0;
    const blockZone = blockMatch && blockMatch[2] ? blockMatch[2].toLowerCase() : undefined;
    // Character-specific: Hand Size and Health
    const handSizeMatch = document.body.innerText.match(/Hand\s*Size\s*:\s*(\d+)/i);
    const handsize = handSizeMatch ? parseInt(handSizeMatch[1]) : undefined;
    const healthMatch = document.body.innerText.match(/Vitality\s*:\s*(\d+)/i);
    const health = healthMatch ? parseInt(healthMatch[1]) : undefined;
    const attackMatch = document.body.innerText.match(/Attack\s*:\s*([+-]?\d+)\s*(high|mid|low)?/i);
    const damage = attackMatch ? parseInt(attackMatch[1]) : 0;
    const zone = attackMatch && attackMatch[2] ? attackMatch[2].toLowerCase() : undefined;
    const imageUrl = document.querySelector('img[src*="preview"]')?.src || '';
    const formats = (document.body.innerText.match(/Legacy|Standard|Spotlight|Retro|Rochester|MHA|Hero Too/gi) || []).map(f => f.trim());
    // Effect text from <div id="text">
    const effectDiv = document.getElementById('text');
    const effectText = effectDiv ? effectDiv.innerText.trim() : '';
    const abilities = effectText ? [{
      id: `${name}-effect-1`,
      type: 'Effect',
      cost: 0,
      effect: effectText
    }] : [];
    return {
      id: cardId,
      name,
      type,
      set,
      rarity,
      formats,
      difficulty,
      control,
      block,
      blockZone,
      damage,
      zone,
      imageUrl,
      abilities,
      ...(type === 'Character' ? { handsize, health } : {})
    };
  }, cardId);
}

async function main() {
  const startId = 12404;
  const endId = 12593;
  const results = [];
  for (let id = startId; id <= endId; id++) {
    try {
      const { execSync } = require('child_process');
      const output = execSync(`node puppeteer-scrape-card.js ${id}`, { encoding: 'utf8' });
      const card = JSON.parse(output);
      if (card && card.name && card.name.trim() !== "") {
        results.push(card);
        console.log(`✓ Card ${id}: ${card.name}`);
      } else {
        console.log(`✗ Card ${id}: Not found or invalid`);
      }
    } catch (e) {
      console.log(`✗ Card ${id}: Error - ${e.message}`);
    }
    await new Promise(r => setTimeout(r, 500)); // polite delay
  }
  fs.writeFileSync('src/cards-data.json', JSON.stringify(results, null, 2));
  console.log(`\nSaved ${results.length} cards to src/cards-data.json`);
}

main();
