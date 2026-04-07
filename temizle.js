const { EmbedBuilder, PermissionsBitField } = require('discord.js');
const fs = require('fs');
const database = require('../database.json');

module.exports = {
    name: 'temizle',
    description: 'Belirtilen sayıda mesaj siler. Maksimum 100 mesaj.',
    async execute(message, args) {

        // Yetki kontrolü
        if(!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)){
            const embed = new EmbedBuilder()
                .setTitle('❌ Yetkisiz')
                .setDescription('Bu komutu kullanmak için **Mesajları Yönet** yetkisine sahip olmalısın!')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        // Miktar kontrolü
        let amount = parseInt(args[0]);
        if(!amount || amount < 1){
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('Lütfen silinecek mesaj sayısını belirt! Örn: `!temizle 10`')
                .setColor(database.embedColor)
                .setFooter({ text: database.embedFooter })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        if(amount > 100) amount = 100; // Discord limiti

        // Mesajları sil
        message.channel.bulkDelete(amount, true)
            .then(deleted => {
                const embed = new EmbedBuilder()
                    .setTitle('🗑️ Mesajlar Silindi')
                    .setDescription(`${deleted.size} mesaj başarıyla silindi.`)
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp();
                message.channel.send({ embeds: [embed] }).then(msg => {
                    setTimeout(() => msg.delete().catch(()=>{}), 5000);
                });

                // Log kanalı varsa
                if(database.messageLogChannelId){
                    const logChannel = message.guild.channels.cache.get(database.messageLogChannelId);
                    if(logChannel){
                        const logEmbed = new EmbedBuilder()
                            .setTitle('🗑️ Mesaj Temizlendi')
                            .setDescription(`**${deleted.size}** mesaj silindi.`)
                            .addFields(
                                { name: 'Yetkili', value: `${message.author.tag}` },
                                { name: 'Kanal', value: `<#${message.channel.id}>` }
                            )
                            .setColor(database.embedColor)
                            .setFooter({ text: database.embedFooter })
                            .setTimestamp();
                        logChannel.send({ embeds: [logEmbed] });
                    }
                }
            })
            .catch(err => {
                console.error(err);
                const embed = new EmbedBuilder()
                    .setTitle('❌ Hata')
                    .setDescription('Mesajlar silinirken bir hata oluştu!')
                    .setColor(database.embedColor)
                    .setFooter({ text: database.embedFooter })
                    .setTimestamp();
                message.channel.send({ embeds: [embed] });
            });
    }
};