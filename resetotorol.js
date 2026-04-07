const fs = require('fs');
const database = require('../database.json');
const { EmbedBuilder, PermissionsBitField } = require('discord.js');

module.exports = {
    name: 'resetotorol',
    description: 'Kayıtlı otorol rolünü sıfırlar',
    execute(message) {

        // Sahip veya yönetici kontrolü
        if(message.author.id !== database.ownerId && !message.member.permissions.has(PermissionsBitField.Flags.Administrator)){
            const embed = new EmbedBuilder()
                .setTitle('❌ Yetkisiz')
                .setDescription('Bu komutu kullanmak için Yönetici olmalı veya bot sahibi olmalısın!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        // Otorol sıfırlama
        database.otorolRoleId = "";
        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));

        const embed = new EmbedBuilder()
            .setTitle('✅ Otorol Rolü Sıfırlandı')
            .setDescription('Artık sunucuya katılan kullanıcılara otomatik rol verilmez.')
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });

        // Setlog kanalı varsa log at
        const logChannelId = database.otorolLogChannelId;
        if(logChannelId){
            const logChannel = message.guild.channels.cache.get(logChannelId);
            if(logChannel){
                const logEmbed = new EmbedBuilder()
                    .setTitle('🗑️ Otorol Rolü Sıfırlandı')
                    .setDescription(`Otorol rolü ${message.author} tarafından sıfırlandı.`)
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp();
                logChannel.send({ embeds: [logEmbed] });
            }
        }
    }
};