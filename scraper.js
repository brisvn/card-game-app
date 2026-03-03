const https = require('https');
const fs = require('fs');

const DELAY_MS = 500; // Delay between requests (half second)
const BATCH_SIZE = 100; // Save progress every 100 cards
const START_ID = 1;
const END_ID = 100000;

const cardsData = [];
let failedIds = [];

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function parseCardData(html) {
  // Extract card data from HTML
  // Check if we got a valid page (looking for the card name in h1 or title)
  
  // Extract name from h1 tags
  const nameMatch = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  
  if (!nameMatch) {
    return null; // Card doesn't exist
  }

  // Extract all img tags and find the preview image
  const allImgMatches = html.matchAll(/<img[^>]*src="([^"]*)"[^>]*>/gi);
  let imageUrl = '';
  for (const match of allImgMatches) {
    if (match[1].includes('preview') || match[1].includes('extensions')) {
      imageUrl = match[1];
      break;
    }
  }

  // Try to extract rarity
  const rarityMatch = html.match(/(Common|Uncommon|Rare|Legendary)/i);
  
  // Try to extract type - look for card type keywords
  const typeMatch = html.match(/Character|Foundation|Spell|Artifact|Land|Creature|Enchantment|Attack|Backup|Action|Asset|Token/i);

  // Extract difficulty, control, and block with zones
  // Expected format: "Difficulty : 0Control : 6Block : +1 high"
  const difficultyMatch = html.match(/Difficulty\s*:\s*(\d+)/i);
  const controlMatch = html.match(/Control\s*:\s*(\d+)/i);
  
  // Block can have format like "+1 high" or "-2 mid" or just a number
  const blockMatch = html.match(/Block\s*:\s*([+-]?\d+)\s*(high|mid|low)?/i);
  
  // Extract attack zone if present
  const attackMatch = html.match(/Attack\s*:\s*([+-]?\d+)\s*(high|mid|low)?/i);

  // Extract effect text from <div id="text">
  const abilities = [];
  const effectDivMatch = html.match(/<div[^>]*id=["']text["'][^>]*>([\s\S]*?)<\/div>/i);
  if (effectDivMatch && effectDivMatch[1]) {
    let effectText = effectDivMatch[1]
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\n+/g, '\n')
      .replace(/\s+$/gm, '')
      .trim();
    if (effectText.length > 0) {
      abilities.push({
        id: `${nameMatch[1]?.trim()}-effect-1`,
        type: 'Effect',
        cost: 0,
        effect: effectText
      });
    }
  }

  return {
    id: null,
    name: nameMatch[1]?.trim() || 'Unknown',
    type: typeMatch?.[0] || 'Unknown',
    rarity: rarityMatch?.[1]?.toLowerCase() || 'common',
    imageUrl: imageUrl || '',
    difficulty: parseInt(difficultyMatch?.[1]) || 0,
    control: parseInt(controlMatch?.[1]) || 0,
    block: parseInt(blockMatch?.[1]) || 0,
    blockZone: blockMatch?.[2]?.toLowerCase() || undefined,
    damage: parseInt(attackMatch?.[1]) || 0,
    zone: attackMatch?.[2]?.toLowerCase() || undefined,
    abilities: abilities.slice(0, 5) // Limit to 5 abilities
  };
}

function fetchCard(id) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'uvsultra.online',
      path: `/showcard.php?id=${id}`,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    };

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const cardData = parseCardData(data);
          if (cardData) {
            cardData.id = String(id);
            resolve(cardData);
          } else {
            resolve(null);
          }
        } catch (error) {
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

async function scrapeCards() {
  console.log(`Starting to scrape cards from ID ${START_ID} to ${END_ID}...`);
  console.log(`Delay between requests: ${DELAY_MS}ms`);
  
  let successCount = 0;

  for (let id = START_ID; id <= END_ID; id++) {
    try {
      const cardData = await fetchCard(id);
      
      if (cardData) {
        cardsData.push(cardData);
        successCount++;
        console.log(`✓ Card ${id}: ${cardData.name}`);
      } else {
        console.log(`✗ Card ${id}: Not found or invalid`);
      }

      // Save progress every BATCH_SIZE cards
      if (id % BATCH_SIZE === 0) {
        fs.writeFileSync(
          'src/cards-data.json',
          JSON.stringify(cardsData, null, 2)
        );
        console.log(`Saved ${cardsData.length} cards so far...`);
      }

      if (id < END_ID) {
        await delay(DELAY_MS);
      }
    } catch (error) {
      console.error(`✗ Card ${id}: Error - ${error.message}`);
      failedIds.push(id);
    }

    // Progress indicator
    if (id % 1000 === 0) {
      console.log(`Progress: ${id}/${END_ID} (${Math.round((id / END_ID) * 100)}%)`);
    }
  }

  // Final save
  fs.writeFileSync('src/cards-data.json', JSON.stringify(cardsData, null, 2));
  
  console.log('\n✓ Scraping complete!');
  console.log(`Total cards found: ${successCount}`);
  console.log(`Failed IDs: ${failedIds.length}`);
  if (failedIds.length > 0) {
    console.log(`Failed IDs: ${failedIds.slice(0, 20).join(', ')}${failedIds.length > 20 ? '...' : ''}`);
  }
}

scrapeCards().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
