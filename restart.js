const fs = require('fs');

module.exports = {
    name: "restart",
    description: "Botu yeniden başlatır (sahibe özel)",
    execute(message, args, client, database) {
        // Sadece bot sahibi
        if(message.author.id !== database.ownerId) 
            return message.reply("❌ Bu komutu sadece bot sahibi kullanabilir!");

        message.channel.send("🔄 Bot yeniden başlatılıyor...").then(() => {
            // restart.txt dosyasıyla uptime sistemi ile uyumlu
            fs.writeFileSync('restart.txt', 'restart komut ile');
            process.exit(0); // bot kapanıp tekrar açılacak (uptime ile)
        });
    }
};