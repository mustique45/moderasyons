const fs = require('fs');
const database = require('../database.json');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'setlog',
    description: 'Belirtilen log kanalını ayarlar. Kullanım: !setlog <log türü> #kanal',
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
        const channel = message.mentions.channels.first();

        // Loglanabilir türler
        const logTypes = ["ban","kick","message","mute","unmute","otorol"];

        if (!type || !logTypes.includes(type) || !channel) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription(`Kullanım: !setlog ${logTypes.join("/")} #kanal`)
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        // Kanal ID kaydet
        switch(type) {
            case "ban": database.banLogChannelId = channel.id; break;
            case "kick": database.kickLogChannelId = channel.id; break;
            case "message": database.messageLogChannelId = channel.id; break;
            case "mute": database.muteLogChannelId = channel.id; break;
            case "unmute": database.unmuteLogChannelId = channel.id; break;
            case "otorol": database.otorolLogChannelId = channel.id; break;
        }

        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));

        const embed = new EmbedBuilder()
            .setTitle('✅ Log Kanalı Ayarlandı')
            .setDescription(`${type.toUpperCase()} log kanalı artık ${channel} olarak ayarlandı.`)
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    },
};