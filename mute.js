const { EmbedBuilder, PermissionsBitField, OverwriteType } = require('discord.js');
const fs = require('fs');
const database = require('../database.json');

module.exports = {
    name: 'mute',
    description: 'Kullanıcıyı mute rolüyle susturur, rol yoksa otomatik oluşturur ve log düşer',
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
            .setDescription('Mute uygulanacak kullanıcıyı etiketleyin!')
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp()
        ]});

        let role = message.guild.roles.cache.get(database.muteRoleId);

        // Rol yoksa oluştur
        if(!role){
            try {
                role = await message.guild.roles.create({
                    name: 'Muted',
                    colors: 'Blue',
                    reason: 'Bot tarafından otomatik mute rolü oluşturuldu',
                    permissions: []
                });

                // Kanallarda izinleri kapat
                message.guild.channels.cache.forEach(async (channel) => {
                    await channel.permissionOverwrites.edit(role, {
                        SendMessages: false,
                        AddReactions: false,
                        Speak: false
                    });
                });

                database.muteRoleId = role.id;
                fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));
            } catch(err){
                console.error(err);
                return message.channel.send({ embeds: [new EmbedBuilder()
                    .setTitle('❌ Hata')
                    .setDescription('Mute rolü oluşturulamadı! Botun yeterli yetkisi olduğundan emin olun.')
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp()
                ]});
            }
        }

        // Rolü ver
        try {
            await user.roles.add(role);

            message.channel.send({ embeds: [new EmbedBuilder()
                .setTitle('✅ Kullanıcı Mutelendi')
                .setDescription(`${user} mutelendi!`)
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp()
            ]});

            // Log kanalı varsa
            if(database.muteLogChannelId){
                const logChannel = message.guild.channels.cache.get(database.muteLogChannelId);
                if(logChannel) logChannel.send({ embeds: [new EmbedBuilder()
                    .setTitle('🔇 Mute')
                    .setDescription(`${user} kullanıcısı ${message.author} tarafından mutelendi.`)
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp()
                ]});
            }

        } catch(err){
            console.error(err);
            message.channel.send({ embeds: [new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('Mute rolü verilirken bir hata oluştu! Botun yetkilerini kontrol edin.')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp()
            ]});
        }
    }
};