const fs = require('fs');
const database = require('../database.json');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'logreset',
    description: 'Belirtilen log kanalını sıfırlar. Kullanım: !logreset ban/kick/message/mute/unmute/otorol',
    execute(message, args) {

        // Sahip veya rol kontrolü
        if (message.author.id !== database.ownerId) {
            const roleId = database.mesajLogRoleId;
            if (!roleId || !message.member.roles.cache.has(roleId)) {
                const embed = new EmbedBuilder()
                    .setTitle('❌ Yetkisiz')
                    .setDescription('Bu komutu kullanmak için sahip olmalı veya yetkili role sahip olmalısın!')
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp();
                return message.channel.send({ embeds: [embed] });
            }
        }

        const type = args[0]?.toLowerCase();

        const logTypes = ["ban","kick","message","mute","unmute","otorol"];

        if (!type || !logTypes.includes(type)) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription(`Kullanım: !logreset ${logTypes.join("/")}`)
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        // Log sıfırlama
        switch(type) {
            case "ban": database.banLogChannelId = null; break;
            case "kick": database.kickLogChannelId = null; break;
            case "message": database.messageLogChannelId = null; break;
            case "mute": database.muteLogChannelId = null; break;
            case "unmute": database.unmuteLogChannelId = null; break;
            case "otorol": database.otorolLogChannelId = null; break;
        }

        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));

        const embed = new EmbedBuilder()
            .setTitle('✅ Log Sıfırlandı')
            .setDescription(`${type.toUpperCase()} log kanalı artık sıfırlandı.`)
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    },
};