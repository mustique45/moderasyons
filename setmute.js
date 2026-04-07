const { EmbedBuilder, PermissionsBitField } = require('discord.js');
const database = require('../database.json');

module.exports = {
    name: 'unmute',
    description: 'Kullanıcının mute rolünü kaldırır ve log atar',
    async execute(message, args) {

        // Yetki kontrolü
        if(message.author.id !== database.ownerId && !message.member.permissions.has(PermissionsBitField.Flags.Administrator)){
            return message.channel.send({ embeds: [new EmbedBuilder()
                .setTitle('❌ Yetkisiz')
                .setDescription('Bu komutu kullanmak için **Yönetici** olmalı veya bot sahibi olmalısın!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp()
            ]});
        }

        const user = message.mentions.members.first();
        if(!user) return message.channel.send({ embeds: [new EmbedBuilder()
            .setTitle('❌ Hata')
            .setDescription('Unmute uygulanacak kullanıcıyı etiketleyin! Örn: `!unmute @kullanıcı`')
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp()
        ]});

        if(!database.muteRoleId) return message.channel.send({ embeds: [new EmbedBuilder()
            .setTitle('❌ Hata')
            .setDescription('Sunucuda mute rolü ayarlı değil! `!setmute @rol` ile ayarlayın.')
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp()
        ]});

        const role = message.guild.roles.cache.get(database.muteRoleId);
        if(!role) return message.channel.send({ embeds: [new EmbedBuilder()
            .setTitle('❌ Hata')
            .setDescription('Mute rolü sunucuda bulunamadı! Rolü kontrol edin.')
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp()
        ]});

        try {
            await user.roles.remove(role);

            // Başarılı unmute mesajı
            message.channel.send({ embeds: [new EmbedBuilder()
                .setTitle('✅ Kullanıcı Unmutelendi')
                .setDescription(`${user} unmutelendi!`)
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp()
            ]});

            // Log kanalı varsa log gönder
            if(database.muteLogChannelId){
                const logChannel = message.guild.channels.cache.get(database.muteLogChannelId);
                if(logChannel) logChannel.send({ embeds: [new EmbedBuilder()
                    .setTitle('🔊 Unmute')
                    .setDescription(`${user} kullanıcısının mutesi ${message.author} tarafından kaldırıldı.`)
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp()
                ]});
            }

        } catch(err){
            console.error(err);
            message.channel.send({ embeds: [new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('Mute rolü alınırken bir hata oluştu! Botun yetkilerini kontrol edin.')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp()
            ]});
        }
    }
};