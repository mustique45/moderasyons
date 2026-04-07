const { EmbedBuilder } = require('discord.js');
const database = require('../database.json');

module.exports = {
    name: 'kick',
    description: 'Bir üyeyi sunucudan atar. Kullanım: !kick @user sebep',
    async execute(message, args) {
        const member = message.mentions.members.first();
        if (!member) return message.reply('Lütfen bir üye etiketleyin!');
        if (!member.kickable) return message.reply('Bu üyeyi atamam!');

        const reason = args.slice(1).join(' ') || 'Belirtilmemiş';
        await member.kick(reason);

        const embed = new EmbedBuilder()
            .setTitle('Üye Atıldı')
            .setDescription(`${member} sunucudan atıldı!\nSebep: ${reason}`)
            .setColor(database.embedColor || 'Orange')
            .setTimestamp()
            .setFooter({ text: database.embedFooter || 'Galaxy moderasyon' });

        message.channel.send({ embeds: [embed] });
        if (database.logChannelId) {
            const logChannel = message.guild.channels.cache.get(database.logChannelId);
            if (logChannel) logChannel.send({ embeds: [embed] });
        }
    },
};