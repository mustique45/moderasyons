const { PermissionsBitField, ChannelType, EmbedBuilder } = require('discord.js');

module.exports = {
    name: "tokatla",

    execute: async (message, args, client, database) => {

        // Yetki kontrolü
        if (!message.member.permissions.has(PermissionsBitField.Flags.MoveMembers)) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Yetkisiz')
                .setDescription('Bunu yapmak için üyeleri taşıma iznin olmalı!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        const member = message.mentions.members.first();
        if (!member) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('Birini etiketlemelisin!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        if (!member.voice.channel) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('Kullanıcı ses kanalında değil!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        const voiceChannels = message.guild.channels.cache
            .filter(c => c.type === ChannelType.GuildVoice);

        if (voiceChannels.size < 2) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('En az 2 ses kanalı olmalı!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        const channelsArray = Array.from(voiceChannels.values());

        let i = 0;
        const interval = setInterval(() => {
            if (!member.voice.channel) {
                clearInterval(interval);
                return;
            }

            let targetChannel = channelsArray[i % channelsArray.length];
            member.voice.setChannel(targetChannel).catch(() => {});

            i++;
            if (i >= 10) clearInterval(interval);
        }, 1000);

        // Başarılı mesaj embed
        const embed = new EmbedBuilder()
            .setTitle('😈 Tokat Atıldı!')
            .setDescription(`${member} kullanıcısı kanallar arasında tokatlandı!`)
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }
};