const puppeteer = require('puppeteer');
const fs = require('fs');

async function scrapeCard(cardId) {
  const url = `https://uvsultra.online/showcard.php?id=${cardId}`;
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle2' });

  // Extract card data
  const card = await page.evaluate((cardId) => {
        // Extract symbols from .card_division.cd3 (alt text of images)
        let symbols = [];
        const cd3 = document.querySelector('.card_division.cd3');
        if (cd3) {
          symbols = Array.from(cd3.querySelectorAll('img[alt]')).map(img => img.alt.trim()).filter(Boolean);
        }
    const name = document.querySelector('h1')?.innerText.trim() || '';
    // Extract set, setName, and cardNumber from the first string inside .card_division.cd1
    let set = '';
    let setName = '';
    let setNumber = '';
    let cardNumber = '';
    const cd1 = document.querySelector('.card_division.cd1');
    if (cd1) {
      // Example: 'Set 71 - Godzilla: Reign of Kaiju #95'
      const text = cd1.textContent.trim();
      const match = text.match(/^Set (\d+) - ([^#]+)#(\d+)/);
      if (match) {
        set = `Set ${match[1]} - ${match[2].trim()}`;
        setName = match[2].trim();
        setNumber = match[1]; // setNumber is the set code (e.g., 71)
        cardNumber = match[3]; // cardNumber is the card's number in the set (e.g., 95)
      }
    }
    // Extract traits (e.g., Unique, Weapon, Ranged, etc.) from .card_division.cd2
    let traits = [];
    const cd2 = document.querySelector('.card_division.cd2');
    if (cd2) {
      // Only take the first line (before any ability/effect text)
      const lines = cd2.textContent.split('\n').map(l => l.trim()).filter(Boolean);
      if (lines.length > 0) {
        // Traits are usually the first line, separated by ' - '
        traits = lines[0].split(' - ').map(t => t.trim()).filter(Boolean);
      }
    }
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
    // Extract speed, zone, and damage from 'Attack : <speed> <zone> / <damage>'
    let speed = undefined;
    let damage = undefined;
    let zone = undefined;
    const attackStatMatch = document.body.innerText.match(/Attack\s*:\s*(\d+)\s*(high|mid|low)\s*\/\s*(\d+)/i);
    if (attackStatMatch) {
      speed = parseInt(attackStatMatch[1]);
      zone = attackStatMatch[2].toLowerCase();
      damage = parseInt(attackStatMatch[3]);
    }
    const imageUrl = document.querySelector('img[src*="preview"]')?.src || '';
    const formats = (document.body.innerText.match(/Legacy|Standard|Spotlight|Retro|Rochester|MHA|Hero Too/gi) || []).map(f => f.trim());
    // Effect text from <div id="text">
    const effectDiv = document.getElementById('text');
    const effectText = effectDiv ? effectDiv.innerText.trim() : '';
    let abilities = [];
    if (effectText) {
      // Split on double newlines or ability keywords
      const parts = effectText.split(/\n\n|(?=Enhance:|Response:|Static:|Blitz:|Activate:|Form:|EX:|Deadlock:|E:|R:|F:|C:|E\[|R\[|F\[)/g).map(s => s.trim()).filter(Boolean);
      abilities = parts.map((part, idx) => {
        // Try to extract type from the start of the part
        const typeMatch = part.match(/^(Enhance|Response|Static|Blitz|Activate|Form|EX|Deadlock|E|R|F|C)(:|\[| )/i);
        let type = typeMatch ? typeMatch[1].replace(/\[|:/,"") : 'Static';
        return {
          id: `${name}-effect-${idx+1}`,
          type,
          cost: 0,
          effect: part
        };
      });
    }
    return {
      id: cardId,
      name,
      type,
      set,
      setName,
      setNumber,
      cardNumber,
      rarity,
      formats,
      difficulty,
      control,
      block,
      blockZone,
      // Only include speed/damage/zone for attacks
      ...(type === 'Attack' ? { speed, damage, zone } : {}),
      imageUrl,
      traits,
      abilities,
      symbols,
      // Only include character stats if it's a Character card
      ...(type === 'Character' ? { handsize, health } : {})
    };
  }, cardId);

  await browser.close();
  return card;
}

async function main() {
  const cardId = process.argv[2];
  if (!cardId) {
    console.error('Usage: node puppeteer-scrape-card.js <cardId>');
    process.exit(1);
  }
  const card = await scrapeCard(cardId);
  console.log(JSON.stringify(card, null, 2));
  // Optionally, append to cards-data.json
  // fs.appendFileSync('src/cards-data.json', JSON.stringify(card, null, 2) + ',\n');
}

main();