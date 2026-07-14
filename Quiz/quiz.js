import fs from "fs";
import readline from "readline";
import chalk from "chalk";

// Load Questions
const questions = JSON.parse(fs.readFileSync("questions.json", "utf-8"));

// CLI setup
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Quiz Logic
let score = 0;
let index = 0;

console.log(chalk.yellow.bold("Welcome to the Quiz App!"));

function askQuestion() {
  // Stop quiz if all questions finished
  if (index >= questions.length) {
    console.log(
      chalk.yellow.bold(
        `\nQuiz Over! Your Final Score is: ${score}/${questions.length}`,
      ),
    );
    rl.close();
    return;
  }

  const q = questions[index];

  console.log(chalk.white(`\nQ${index + 1}: ${q.question}`));

  q.options.forEach((option, i) => {
    console.log(chalk.green(`${i + 1}. ${option}`));
  });

  rl.question(chalk.cyan("Your answer (number): "), (answer) => {
    if (parseInt(answer) === q.answer) {
      console.log(chalk.green("✅ Correct!"));
      score++;
    } else {
      console.log(
        chalk.red(`❌ Wrong! Correct answer: ${q.options[q.answer - 1]}`),
      );
    }

    index++;
    askQuestion();
  });
}

askQuestion();
