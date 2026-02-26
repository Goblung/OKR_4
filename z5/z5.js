
const counts = {};
const resultOrder = [];
const output = document.getElementById('output');
document.addEventListener('keydown', (event) => {
    const char = event.key;
    if (char.length !== 1) return;
    counts[char] = (counts[char] || 0) + 1;
    if (counts[char] === 2) {
        resultOrder.push(char);
        output.textContent = resultOrder.join('');
    }
});
