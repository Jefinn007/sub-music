
import { Bot } from '@tusile/bot';

const bot = new Bot();

bot.command(
  {
    name: 'ping',
    description: 'Testar se o Sub Music está online'
  },
  (i) => i.reply('Sub Music está online!')
);

bot.on('error', (error) => {
  console.error('Erro:', error);
});

await bot.start();
