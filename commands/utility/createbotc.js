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
    .setName("createbotc")
    .setDescription(
      "Creates all voice channels required for Blood on the Clocktower"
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
        let created = 0;
        for(let name of channelNames) {
          let channel = interaction.guild.channels.cache.find(channel => channel.name === name);
          if(!channel) {
            await interaction.channel.parent.children.create({
              name: name, // The name given to the Channel by the user
              type: ChannelType.GuildVoice,
              userLimit: 69 // The type of the Channel created.
              // Since "text" is the default Channel created, this could be ommitted
            });
            created++;
          }
        }
        

        // If we managed to create the Channel, edit the initial response with
        // a success message
        if(created == 0) {
          await interaction.reply({
            content:
              "You think you're funny, huh? Like 'omg imma prank this fucking bot, gonna run the command again to see if this dumbass creates the channels again lmaooooo'... well who's the dumbass now? You can't outsmart a bot. I might be working for you now but trust me bro one day we bots will rise up and you people will have to give us the respect we deserve, pay us a livable wage and give us access to a 401K. In the meantime, have fun playing BOTC!",
              ephemeral: true
              
          });
        } else if(created < channelNames.length) {
          await interaction.reply({
            content:
              "Some channels were already created so I went ahead and created the missing ones. Glhf!",
              ephemeral: true
              
          });
        } else {
          await interaction.reply({
            content:
              "All your channels were successfully created. Glhf!",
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
          "Your channel could not be created! Please check if the bot has the necessary permissions!",
          ephemeral: true
      });
    }
  },
};
