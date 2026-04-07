const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'pp',
    description: 'Kullanıcının profil fotoğrafını gösterir',

    async execute(message, args) {

        // Kullanıcıyı al (etiket yoksa kendisi)
        const user = message.mentions.users.first() || message.author;

        // Avatar URL (JPG)
        const avatar = user.displayAvatarURL({
            extension: 'jpg',
            size: 1024
        });

        const embed = new EmbedBuilder()
            .setTitle(`${user.username} - Profil Fotoğrafı`)
            .setImage(avatar)
            .setColor('#00FFFF')
            .setFooter({ text: `ID: ${user.id}` })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }
};