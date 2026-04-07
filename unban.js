const { EmbedBuilder } = require('discord.js');
const database = require('../database.json');

module.exports = {
    name: 'unban',
    description: 'Bir üyeyi ban kaldırır. Kullanım: !unban userID',
    async execute(message, args) {
        const userId = args[0];
        if (!userId) return message.reply('Lütfen bir kullanıcı ID girin!');

        await message.guild.members.unban(userId).catch(() => message.reply('ID geçersiz veya kullanıcı banlı değil!'));

        const embed = new EmbedBuilder()
            .setTitle('Ban Kaldırıldı')
            .setDescription(`Ban kaldırıldı: <@${userId}>`)
            .setColor(database.embedColor || 'Green')
            .setTimestamp()
            .setFooter({ text: database.embedFooter || 'Galaxy moderasyon' });

        message.channel.send({ embeds: [embed] });
        if (database.logChannelId) {
            const logChannel = message.guild.channels.cache.get(database.logChannelId);
            if (logChannel) logChannel.send({ embeds: [embed] });
        }
    },
};