const { EmbedBuilder, PermissionsBitField } = require('discord.js');
const fs = require('fs');
const database = require('../database.json');

module.exports = {
    name: 'otorol',
    description: 'Sunucuya yeni katılanlara verilecek otomatik rolü ayarlar',
    async execute(message, args) {

        // Sahip veya yönetici kontrolü
        if(message.author.id !== database.ownerId && !message.member.permissions.has(PermissionsBitField.Flags.Administrator)){
            const embed = new EmbedBuilder()
                .setTitle('❌ Yetkisiz')
                .setDescription('Bu komutu kullanmak için **Yönetici** yetkisine sahip olmalı veya bot sahibi olmalısın!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        const role = message.mentions.roles.first();
        if(!role){
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('Lütfen bir rol etiketleyin!\nÖrn: `!otorol @kayıtsız`')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        // Rolü database.json'a kaydet
        database.otorolRoleId = role.id;
        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));

        const embed = new EmbedBuilder()
            .setTitle('✅ Otorol Rolü Ayarlandı')
            .setDescription(`Yeni katılan kullanıcılara verilecek rol: ${role}`)
            .setColor(database.embedColor)
            .setFooter({ text: database.embedFooter })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });

        // Log kanalı varsa log at
        if(database.otorolLogChannelId){
            const logChannel = message.guild.channels.cache.get(database.otorolLogChannelId);
            if(logChannel){
                const logEmbed = new EmbedBuilder()
                    .setTitle('📌 Otorol Rolü Ayarlandı')
                    .setDescription(`${role} rolü ${message.author} tarafından otomatik rol olarak ayarlandı.`)
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp();
                logChannel.send({ embeds: [logEmbed] });
            }
        }
    }
};