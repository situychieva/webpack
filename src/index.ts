import './styles/main.css';
import { greet } from './ts/greeter';

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('greetBtn');
  const output = document.getElementById('output');

  btn?.addEventListener('click', () => {
    if (output) output.textContent = greet('World');
  });
});
