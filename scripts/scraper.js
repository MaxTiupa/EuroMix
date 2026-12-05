const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const WEBSITE_URL = 'https://euromixbazar.choiceqr.com/delivery/section:frozen';
const OUTPUT_FILE = path.join(__dirname, 'products.json');

async function scrapeProducts() {
  try {
    console.log('🔍 Завантаження сторінки...');
    const { data } = await axios.get(WEBSITE_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const $ = cheerio.load(data);
    const products = [];

    console.log('📦 Парсинг товарів...');

    // Adjust selectors based on actual website structure
    const productElements = $('.product-item, [data-product], .product-card');

    productElements.each((index, element) => {
      const name = $(element).find('.product-name, h2, .title').text().trim();
      const priceText = $(element).find('.price, .product-price').text().trim();
      const image = $(element).find('img').attr('src');
      const description = $(element).find('.description, .product-desc').text().trim();
      const link = $(element).find('a').attr('href');

      if (name && priceText) {
        const price = parseFloat(priceText.replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;

        products.push({
          id: index + 1,
          name,
          price,
          image: image ? new URL(image, WEBSITE_URL).href : null,
          description: description || '',
          link: link ? new URL(link, WEBSITE_URL).href : null,
          category: 'Заморожені',
          scraped_at: new Date().toISOString()
        });
      }
    });

    if (products.length === 0) {
      console.warn('⚠️ Товари не знайдені. Перевірте селектори.');
      console.log('📄 Вміст сторінки (перші 2000 символів):');
      console.log(data.substring(0, 2000));
    } else {
      console.log(`✅ Знайдено ${products.length} товарів`);

      fs.writeFileSync(OUTPUT_FILE, JSON.stringify(products, null, 2), 'utf-8');
      console.log(`💾 Збережено в ${OUTPUT_FILE}`);

      // Show first product as example
      console.log('\n📋 Приклад першого товару:');
      console.log(JSON.stringify(products[0], null, 2));
    }

    return products;
  } catch (error) {
    console.error('❌ Помилка скрейпінгу:', error.message);
    if (error.response) {
      console.error('Статус:', error.response.status);
    }
    process.exit(1);
  }
}

// Run scraper if executed directly
if (require.main === module) {
  scrapeProducts();
}

module.exports = { scrapeProducts };
