import readline from 'readline';
import { stdin, stdout } from 'process';

const rl = new readline.promises.createInterface({
  input: stdin,
  output: stdout,
});
const something = await rl.question('Input: ');

function isEven(n) {
  if (n < 0) return false; // handle negatives

  if (n === 0) {
    return true;
  } else if (n === 1) {
    return false;
  } else {
    return isEven(n - 2);
  }
}

const isItEven = isEven(something);
console.log(isItEven);
rl.close();
