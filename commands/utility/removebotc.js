const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require("discord.js");

const channelNames = [
  "😈│Meeting Room",
  "😈│Medbay",
  "😈│Electrical",
  "😈│Specimen",
  "😈│Reactor",
  "😈│Navigation",
  "😈│Communications",
]

module.exports = {
  data: new SlashCommandBuilder()
    .setName("removebotc")
    .setDescription(
      "Removes all voice channels created for Blood on the Clocktower"
    ),
  async execute(interaction) {
    // await interaction.reply({
    //   content: "Fetched all input and working on your request!",
    // });

    try {
      console.log("here at " + interaction.channel.parent.id)
      // Now create the Channel in the server.
      // Check if this Channel where the command was used belongs to a Category
      if (interaction.channel.parent) {
        // If the Channel where the command belongs to a Category,
        // create another Channel in the same Category.
        let removed = 0;

        for(let name of channelNames) {
          let channel = interaction.guild.channels.cache.find(channel => channel.name === name);
          if(channel) {
            channel.delete();
            removed++;
          }
        }
        

        // If we managed to create the Channel, edit the initial response with
        // a success message
        if(removed == 0) {
          await interaction.reply({
            content:
              "I could not remove the channels for some reason. If you created the channels manually 1) uhhh rude, and 2) remove those yourself and then create new ones using the /createbotc command. If you haven't created the channels at all, Haha Very Funny",
              ephemeral: true
              
          });
        } else if(removed < channelNames.length) {
          await interaction.reply({
            content:
              "Some channels were already removed so I went ahead and removed the missing ones. GG!",
              ephemeral: true
              
          });
        } else {
          await interaction.reply({
            content:
              "All your channels were successfully removed. GG!",
              ephemeral: true
              
          });
        }
        return;
      }
    } catch (error) {
      // If an error occurred and we were not able to create the Channel
      // the bot is most likely received the "Missing Permissions" error.
      // Log the error to the console
      console.log(error);
      // Also inform the user that an error occurred and give them feedback
      // about how to avoid this error if they want to try again
      await interaction.reply({
        content:
          "Your channels could not be removed! Please check if the bot has the necessary permissions!",
          ephemeral: true
      });
    }
  },
};
