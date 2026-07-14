import axios from "axios";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const API_URL = "https://open.er-api.com/v6/latest";

async function currencyConvertor(from, to, amount) {
  try {
    const res = await axios.get(`${API_URL}/${from}`);
    const rates = res.data.rates;
    if (!rates[to.toUpperCase()]) {
      console.log(`Currency Code ${to} not found.`);
    }
    const converted = amount * rates[to.toUpperCase()];
    console.log(
      `${amount} ${from.toUpperCase()}= ${converted.toFixed(2)} ${to.toUpperCase()}`,
    );
  } catch (error) {
    console.error("Error while fetching currency rates:", error);
  }
}
rl.question("Enter Target Currency.. (eg: USD)", (from) => {
  rl.question("Enter the base Currency..(eg: INR)", (to) => {
    rl.question("Enter the amount to be converted..", (amount) => {
      currencyConvertor(from, to, parseFloat(amount));
    });
  });
});
