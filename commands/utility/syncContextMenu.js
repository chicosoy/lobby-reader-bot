const { ContextMenuCommandBuilder, ApplicationCommandType } = require("discord.js");

module.exports = {
  data: new ContextMenuCommandBuilder()
    .setName("Sync this lobby")
    .setType(ApplicationCommandType.Message),
  async execute() {
    
  },
};
