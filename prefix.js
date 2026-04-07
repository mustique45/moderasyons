const fs = require('fs');

module.exports = {
    name: "prefix",
    description: "Prefixi değiştirir",
    execute(message, args, client, database) {
        if(!args[0]) return message.reply(`Yeni prefixi yazmalısın! Örn: !prefix ?`);

        const yeniPrefix = args[0];
        database.prefix = yeniPrefix;

        // database.json’a kaydet
        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));

        message.channel.send(`✅ Prefix artık **${yeniPrefix}** olarak değiştirildi!`);
    }
};