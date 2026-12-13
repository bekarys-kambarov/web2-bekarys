const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/style.css">
    <div class="card">
      <h1>BMI Calculator</h1>
      <form action="/calculate-bmi" method="POST" onsubmit="return checkForm()">
        <label>Weight (kg): <input type="number" id="weight" name="weight" step="0.1" required></label><br><br>
        <label>Height (m): <input type="number" id="height" name="height" step="0.01" placeholder="e.g. 1.75" required></label><br><br>
        <button type="submit">Calculate</button>
      </form>

      <script>
        function checkForm() {
          var weight = document.getElementById('weight').value;
          var height = document.getElementById('height').value;

          if (weight <= 0 || height <= 0) {
            alert('Weight and height must be positive numbers.');
            return false;
          }
          return true;
        }
      </script>
    </div>
  `);
});
app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  const isValid =
    Number.isFinite(weight) && weight > 0 &&
    Number.isFinite(height) && height > 0;

  if (!isValid) {
    return res.status(400).send('<h1>Error: type correct numbers.</h1><a href="/">Back</a>');
  }

  const bmi = weight / (height * height);

  let category;
  let cssClass;
if (bmi < 18.5) {
  category = 'Underweight';
  cssClass = 'underweight';
} else if (bmi < 24.9) {
  category = 'Normal weight';
  cssClass = 'normal';
} else if (bmi < 29.9) {
  category = 'Overweight';
  cssClass = 'overweight';
} else {
  category = 'Obese';
  cssClass = 'obese';
}

  res.send(`
  <link rel="stylesheet" href="/style.css">
  <div class="card">
    <h1>Your result</h1>
    <p>Weight: ${weight} kg, Height: ${height} m</p>
    <h2>BMI: ${bmi.toFixed(2)}</h2>
    <h2 class="${cssClass}">Category: ${category}</h2>
    <a href="/">Count again</a>
  </div>
`);
});
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});