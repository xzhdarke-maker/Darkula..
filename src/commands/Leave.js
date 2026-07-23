const { SlashCommandBuilder } = require("@discordjs/builders");
const { getVoiceConnection } = require("@discordjs/voice");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("leave")
    .setDescription("Disconnect the bot from the voice channel"),

  async execute(interaction) {
    // Only the server owner can use this command
    if (interaction.guild.ownerId !== interaction.user.id) {
      return interaction.reply({
        content: "❌ Only the server owner can use this command.",
        ephemeral: true,
      });
    }

    const connection = getVoiceConnection(interaction.guild.id);

    if (!connection) {
      return interaction.reply({
        content: "❌ I'm not connected to any voice channel.",
        ephemeral: true,
      });
    }

    connection.destroy();

    return interaction.reply({
      content: "👋 Disconnected from the voice channel.",
      ephemeral: true,
    });
  },
};
