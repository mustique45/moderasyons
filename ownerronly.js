const fs = require('fs');
const database = require('../database.json');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'yasakla',
    description: 'Bu komutu sadece sahibi kullanabilir yapar. Kullanım: !yasakla komutismi',
    execute(message, args) {
        if (message.author.id !== database.ownerId) return;

        const cmd = args[0];
        if (!cmd) {
            const embed = new EmbedBuilder()
                .setTitle('Hata')
                .setDescription('Lütfen bir komut ismi girin!')
                .setColor(database.embedColor || "#ff0000")
                .setFooter({ text: database.embedFooter || "Galaxy moderasyon" })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        const index = database.ownerOnlyCommands.indexOf(cmd.toLowerCase());

        let embed;
        if (index === -1) {
            database.ownerOnlyCommands.push(cmd.toLowerCase());
            embed = new EmbedBuilder()
                .setTitle('✅ Komut Sahip Kısıtlaması Eklendi')
                .setDescription(`\`${cmd}\` komutu artık sadece sahibi tarafından kullanılabilir.`)
                .setColor(database.embedColor || "#0099ff");
        } else {
            database.ownerOnlyCommands.splice(index, 1);
            embed = new EmbedBuilder()
                .setTitle('✅ Komut Sahip Kısıtlaması Kaldırıldı')
                .setDescription(`\`${cmd}\` komutu artık herkes tarafından kullanılabilir.`)
                .setColor(database.embedColor || "#0099ff");
        }

        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));
        embed.setFooter({ text: database.embedFooter || "Galaxy moderasyon" }).setTimestamp();
        message.channel.send({ embeds: [embed] });
    },
};