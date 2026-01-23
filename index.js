const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;
app.use(bodyParser.json());
// Подключение статических файлов из папки 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Маршрут для главной страницы
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'NoviySite.html'));
});

app.get('/items', (req, res) => {
  let data = [{
    title: "Beer",
    year: "2020",
    type: "Pivnuha",
    description: "Beer is a low-alcohol beverage produced by the alcoholic fermentation of malt wort (usually barley) using brewer's yeast, and the addition of hops for flavor and aroma. Depending on the recipe and additives, there are many different types of beer. According to Russian law, beer consists of malt, hops, and water, while the content of other ingredients (such as sugar) must not exceed 2%.",
    image: "./image/content/pivo.jpg",
}, {
    title: "Calvados",
    year: "2018",
    type: "Dom Andreya",
    description: "Calvados is a spirit (fruit brandy) produced in the Normandy region of France by distilling apple and pear cider.After distillation, the drink is aged in oak barrels, imparting a rich apple aroma and complex flavor.The quality of Calvados is strictly regulated by French law, which defines the fruit varieties, production methods and aging time.",
    image: "./image/content/calvados.jpg",
}, {
    title: "Vodka",
    year: "2018",
    type: "Red and White",
    description: "Vodka is a strong alcoholic drink, a colorless water-alcohol solution obtained by mixing rectified ethyl alcohol with prepared water.To achieve a neutral taste and aroma, the drink undergoes multiple distillations and filtration(often using activated carbon).",
    image: "./image/content/vodka.jpg",
}];
  res.send(JSON.stringify([data[parseInt(req.query.index)]]));
})

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});