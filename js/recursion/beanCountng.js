import readline from 'readline';
import { stdin, stdout } from 'process';

const rl = readline.promises.createInterface({ input: stdin, output: stdout });

const input = await rl.question('Input String: ');
const target = await rl.question('Target charecter: ');

function count(str, tar) {
  const lastCharacter = str.length - 1;
  const updatedString = str.slice(0, lastCharacter);
  if (str.length < 1) return 0;

  if (str.charAt(lastCharacter) === tar) {
    return 1 + count(updatedString, tar);
  }

  return count(updatedString, tar);
}

const n = count(input, target);
console.log(n);
rl.close();
