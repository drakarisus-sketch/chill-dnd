const TelegramBot = require('node-telegram-bot-api');

const token = '8739519929:AAEZbbe9ZqfQ9lPO5tfnkt0TU4XL8hOzHCc';
const bot = new TelegramBot(token, { polling: true });

function rollDice(input) {
    const match = input.replace(/\s/g,'').match(/(\d*)d(\d+)([+-]\d+)?/);

    if (!match) return null;

    const num = match[1] ? parseInt(match[1]) : 1;
    const sides = parseInt(match[2]);
    const mod = match[3] ? parseInt(match[3]) : 0;

    let rolls = [];
    for (let i = 0; i < num; i++) {
        rolls.push(Math.floor(Math.random() * sides) + 1);
    }

    const total = rolls.reduce((a,b)=>a+b,0) + mod;

    return { rolls, mod, total };
}

bot.onText(/\/roll (.+)/, (msg, match) => {
    const expr = match[1];
    const result = rollDice(expr);

    if (!result) {
        bot.sendMessage(msg.chat.id, 'Формат: /roll 2d6+3');
        return;
    }

    let text = `🎲 ${expr}\n`;
    text += `Броски: [${result.rolls.join(', ')}]\n`;

    if (result.mod)
        text += `Мод: ${result.mod}\n`;

    text += `Итого: ${result.total}`;

    bot.sendMessage(msg.chat.id, text);
});
