const { EmbedBuilder } = require('discord.js');
const database = require('../database.json');

module.exports = {
    name: 'ping',
    description: 'Botun gerçek ping değerini gösterir. Kullanım: !ping',
    async execute(message, args) {
        const start = Date.now(); // komut başlama zamanı

        const embed = new EmbedBuilder()
            .setTitle('🏓 Pong!')
            .setDescription('Ping ölçülüyor...')
            .setColor(database.embedColor || "#0099ff")
            .setFooter({ text: database.embedFooter || 'Galaxy moderasyon' })
            .setTimestamp();

        // embedi gönder ve sürenin farkını al
        const msg = await message.channel.send({ embeds: [embed] });
        const end = Date.now();
        const ping = end - start;

        // embedi güncelle
        const embed2 = new EmbedBuilder()
            .setTitle('🏓 Pong!')
            .setDescription(`Bot gecikmesi: **${ping} ms**\nWebSocket gecikmesi: **${Math.round(message.client.ws.ping)} ms**`)
            .setColor(database.embedColor || "#0099ff")
            .setFooter({ text: database.embedFooter || 'Galaxy moderasyon' })
            .setTimestamp();

        msg.edit({ embeds: [embed2] });
    },
};