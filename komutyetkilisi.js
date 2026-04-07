const fs = require('fs');
const database = require('../database.json');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'kısıtla',
    description: 'Bir komuta sadece belirli rol(ler) kullanabilir yapar. Kullanım: !kısıtla <komut> <@rol>',
    execute(message, args) {
        // Sadece owner veya admin
        if (message.author.id !== database.ownerId && !message.member.permissions.has("Administrator")) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Yetkisiz')
                .setDescription('Bu komutu sadece bot sahibi veya admin kullanabilir!')
                .setColor(database.embedColor || "#ff0000")
                .setFooter({ text: database.embedFooter || "Galaxy moderasyon" })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        const cmdName = args[0]?.toLowerCase();
        const role = message.mentions.roles.first(); // Etiketlenen rolü al

        if (!cmdName || !role) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Hata')
                .setDescription('Kullanım: !komutyetkilisi <komut> <@rol>')
                .setColor(database.embedColor || "#ff0000")
                .setFooter({ text: database.embedFooter || "Galaxy moderasyon" })
                .setTimestamp();
            return message.channel.send({ embeds: [embed] });
        }

        // Eğer rolRestrictedCommands daha önce hiç oluşturulmamışsa başlat
        if (!database.roleRestrictedCommands) database.roleRestrictedCommands = {};
        if (!database.roleRestrictedCommands[cmdName]) database.roleRestrictedCommands[cmdName] = [];

        const roleId = role.id;
        const index = database.roleRestrictedCommands[cmdName].indexOf(roleId);

        let embed;
        if (index === -1) {
            database.roleRestrictedCommands[cmdName].push(roleId);
            embed = new EmbedBuilder()
                .setTitle('✅ Rol Eklendi')
                .setDescription(`\`${cmdName}\` komutu artık ${role} rolüne sahip kullanıcılar tarafından kullanılabilir.`)
                .setColor(database.embedColor || "#0099ff");
        } else {
            database.roleRestrictedCommands[cmdName].splice(index, 1);
            embed = new EmbedBuilder()
                .setTitle('✅ Rol Kaldırıldı')
                .setDescription(`\`${cmdName}\` komutu artık ${role} rolüne sahip kullanıcılar tarafından kullanılamaz.`)
                .setColor(database.embedColor || "#0099ff");
        }

        fs.writeFileSync('./database.json', JSON.stringify(database, null, 2));
        embed.setFooter({ text: database.embedFooter || "Galaxy moderasyon" }).setTimestamp();
        message.channel.send({ embeds: [embed] });
    },
};