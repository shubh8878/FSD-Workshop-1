const fs = require('node:fs/promises');
const file = 'notes.txt';

async function main() {
  try {
    await fs.writeFile(file, 'FSD Workshop-I\n');
    console.log('File created.');
    console.log('Original content:\n' + await fs.readFile(file, 'utf8'));
    await fs.appendFile(file, 'Learning Node.js file system module.\n');
    console.log('Updated content:\n' + await fs.readFile(file, 'utf8'));
    await fs.unlink(file);
    console.log('File deleted.');
  } catch (err) {
    console.error(err.message);
  }
}
main();
