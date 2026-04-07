const fs = require('fs');
const database = require('../database.json');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'embed',
    description: 'Tüm komutların embed renk ve footerını ayarlar',
    execute(message, args) {
        const color = args[0];
        const footer = args.slice(1).join(' ');

        if (!color && !footer) {
            const embed = new EmbedBuilder()
                .setTitle('Hata')
                .setDescription('Lütfen renk veya footer girin!')
                .setColor(database.embedColor || "#0099ff")
                .setFooter({ text: database.embedFooter || "Galaxy moderasyon" })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        if (color) database.embedColor = color;
        if (footer) database.embedFooter = footer;

        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));

        const embed = new EmbedBuilder()
            .setTitle('✅ Embed Ayarları Güncellendi')
            .setDescription(`Renk: ${color || database.embedColor}\nFooter: ${footer || database.embedFooter}`)
            .setColor(database.embedColor || "#0099ff")
            .setFooter({ text: database.embedFooter || "Galaxy moderasyon" })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    },
};