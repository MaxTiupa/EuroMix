const fs = require('fs');
const path = require('path');

/**
 * Імпортувати товари з JSON файлу в базу даних
 */
async function importProducts() {
  const productsFile = path.join(__dirname, 'products.json');

  if (!fs.existsSync(productsFile)) {
    console.error('❌ Файл products.json не знайдено. Спочатку запустіть скрейпер: npm run scraper');
    process.exit(1);
  }

  try {
    const productsData = JSON.parse(fs.readFileSync(productsFile, 'utf-8'));
    console.log(`📦 Завантажено ${productsData.length} товарів з файлу`);

    // This would normally connect to the backend API
    // For now, just show the data structure
    console.log('\n✅ Готово до імпорту в базу даних');
    console.log('Використайте POST /api/products для додавання в базу');
    console.log('\nПриклад запиту:');
    console.log(JSON.stringify({
      method: 'POST',
      url: 'http://localhost:3000/products',
      body: productsData[0]
    }, null, 2));

    return productsData;
  } catch (error) {
    console.error('❌ Помилка імпорту:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  importProducts();
}

module.exports = { importProducts };
