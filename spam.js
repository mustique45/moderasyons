module.exports = {
    name: "spam",
    description: "Spam korumayı aç/kapa",
    execute(message, args, client, database) {
        if(!args[0] || !["aç","kapa"].includes(args[0].toLowerCase())) 
            return message.reply(`Kullanım: !spam aç/kapa`);
        
        const durum = args[0].toLowerCase() === "aç";
        database.spamKoruma = durum;
        require('fs').writeFileSync('./database.json', JSON.stringify(database, null, 2));

        message.channel.send(`⚠️ Spam koruma artık **${durum ? "AÇIK" : "KAPALI"}**`);
    }
};