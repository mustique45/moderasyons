const { EmbedBuilder } = require('discord.js');
const database = require('../database.json');

module.exports = {
    name: 'owner',
    description: 'Bot sahibinin bilgilerini gösterir. Kullanım: !owner',
    execute(message) {
        const embed = new EmbedBuilder()
            .setTitle('🤵 Bot Sahibi')
            .setDescription(`Sahip: <@${database.ownerId}>\nID: ${database.ownerId}\nİletişim: DM üzerinden ulaşabilirsiniz`)
            .setColor(database.embedColor || "#0099ff")
            .setFooter({ text: database.embedFooter || 'Galaxy moderasyon' })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    },
};