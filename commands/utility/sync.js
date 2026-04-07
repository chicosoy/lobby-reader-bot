const { SlashCommandBuilder } = require("discord.js");

const AMONG_US_LOBBIES = process.env.AMONG_US_LOBBIES_CHANNEL_ID;
const OTHER_GAMES_LOBBIES = process.env.OTHER_GAMES_LOBBIES_CHANNEL_ID;
const AMONG_US_LINEUPS = process.env.AMONG_US_LINEUPS_CHANNEL_ID;
const OTHER_GAMES_LINEUPS = process.env.OTHER_GAMES_LINEUPS_CHANNEL_ID;

module.exports = {
  data: new SlashCommandBuilder()
    .setName("synclobbies")
    .setDescription("Synchronizes lobbies and lineups with the information in our spreadsheet"),
  async execute(interaction) {
    let channelId = interaction.channel.id;
    if (
      channelId == AMONG_US_LOBBIES ||
      channelId == OTHER_GAMES_LOBBIES ||
      channelId == AMONG_US_LINEUPS ||
      channelId == OTHER_GAMES_LINEUPS
    ) {
      console.log("ChannelId", interaction.channel.id);
      await interaction.channel.messages
        .fetch({ limit: 10, cache: false })
        .then(async (messages) => {
          console.log(messages);
          //   console.log(JSON.stringify(messages));
          let endpoint = "";
          switch (channelId) {
            case AMONG_US_LOBBIES:
            case OTHER_GAMES_LOBBIES:
              endpoint = "synclobbies";
              break;
            case AMONG_US_LINEUPS:
            case OTHER_GAMES_LINEUPS:
              endpoint = "synclineups";
              break;
          }
          const apiBaseUrl = process.env.API_BASE_URL;
          fetch(`${apiBaseUrl}/api/sync/${endpoint}`, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify(messages),
          })
            .catch((error) => console.log(error));
            interaction.reply({ content: "Synchronization has been queued!", ephemeral: true })
        })
        .catch(console.error);
    }
  },
};
