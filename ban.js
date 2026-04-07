const { EmbedBuilder } = require('discord.js');
const database = require('../database.json');
const sendLog = require('../utils/log');

module.exports = {
    name: 'ban',
    description: 'Bir üyeyi banlar. Kullanım: !ban @user sebep',
    async execute(message, args) {

        const member = message.mentions.members.first();
        if (!member) return message.reply('Kullanıcı etiketle!');

        const reason = args.slice(1).join(' ') || 'Belirtilmemiş';

        await member.ban({ reason });

        const embed = new EmbedBuilder()
            .setTitle('🔨 Üye Banlandı')
            .setDescription(`${member} sunucudan banlandı!`)
            .addFields(
                { name: 'Sebep', value: reason },
                { name: 'Yetkili', value: `${message.author}` }
            )
            .setColor(database.embedColor || "#0099ff")
            .setFooter({ text: database.embedFooter })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });

        // 🔥 LOG
        sendLog(message, "Ban Logu", [
            { name: "Kullanıcı", value: `${member.user.tag} (${member.id})` },
            { name: "Yetkili", value: `${message.author.tag} (${message.author.id})` },
            { name: "Sebep", value: reason }
        ]);
    },
};