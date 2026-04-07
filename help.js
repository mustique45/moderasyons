const { EmbedBuilder } = require('discord.js');
const database = require('../database.json');

module.exports = {
    name: 'help',
    description: 'Kullanıcının yetkisine göre kullanılabilir veya tüm komutları gösterir.',
    execute(message, args) {
        const commands = message.client.commands;

        const isAdmin = message.author.id === database.ownerId || message.member.permissions.has("Administrator");

        const embed = new EmbedBuilder()
            .setTitle(isAdmin ? '🛡 Admin / Sahip Komutları' : '🛠 Kullanılabilir Komutlar')
            .setColor(database.embedColor || "#0099ff")
            .setFooter({ text: database.embedFooter || "Galaxy moderasyon" })
            .setTimestamp();

        commands.forEach(cmd => {
            const ownerOnly = database.ownerOnlyCommands.includes(cmd.name);
            const roleRestricted = database.roleRestrictedCommands[cmd.name] || [];

            // Kullanıcının rol ID’leri
            const hasRole = roleRestricted.length > 0
                ? message.member.roles.cache.some(r => roleRestricted.includes(r.id))
                : true;

            if (!isAdmin) {
                // Normal kullanıcı → sadece kullanabileceği komutlar
                if (!ownerOnly && hasRole) {
                    embed.addFields({ name: cmd.name, value: cmd.description || "Açıklama yok" });
                }
            } else {
                // Admin/owner → tüm komutları göster
                const roleNames = roleRestricted.length > 0
                    ? roleRestricted.map(id => `<@&${id}>`).join(', ')
                    : "Herkes";
                embed.addFields({ 
                    name: cmd.name, 
                    value: `${cmd.description || "Açıklama yok"}\nRol Kısıtlı: ${roleNames}\nOwnerOnly: ${ownerOnly ? "Evet" : "Hayır"}` 
                });
            }
        });

        message.channel.send({ embeds: [embed] });
    },
};