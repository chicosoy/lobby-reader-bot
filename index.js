require("dotenv").config(); //initializes dotenv
const Discord = require("discord.js"); //imports discord.js
const fs = require("node:fs");
const path = require("node:path");
const { Client, Collection, Events, GatewayIntentBits, ActivityType } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
}); //creates new client

client.commands = new Collection();

const foldersPath = path.join(__dirname, "commands");
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
  const commandsPath = path.join(foldersPath, folder);
  const commandFiles = fs
    .readdirSync(commandsPath)
    .filter((file) => file.endsWith(".js"));
  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    // Set a new item in the Collection with the key as the command name and the value as the exported module
    if ("data" in command && "execute" in command) {
      client.commands.set(command.data.name, command);
    } else {
      console.log(
        `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`
      );
    }
  }
}

client.on("ready", () => {
  console.log(`Logged in as ${client.user.tag}!`);
  client.user.setPresence({ 
    activities: [{ 
        name: 'with my peanits', 
        type: ActivityType.Playing,
    }], 
    status: 'online' 
});
});

client.on(Events.InteractionCreate, async interaction => {
	if (!interaction.isChatInputCommand()) return;

	const command = interaction.client.commands.get(interaction.commandName);

	if (!command) {
		console.error(`No command matching ${interaction.commandName} was found.`);
		return;
	}

	try {
		await command.execute(interaction);
	} catch (error) {
		console.error(error);
		if (interaction.replied || interaction.deferred) {
			await interaction.followUp({ content: 'There was an error while executing this command!', flags: MessageFlags.Ephemeral });
		} else {
			await interaction.reply({ content: 'There was an error while executing this command!', flags: MessageFlags.Ephemeral });
		}
	}
});

const AMONG_US_LOBBIES = process.env.AMONG_US_LOBBIES_CHANNEL_ID;
const OTHER_GAMES_LOBBIES = process.env.OTHER_GAMES_LOBBIES_CHANNEL_ID;
const AMONG_US_LINEUPS = process.env.AMONG_US_LINEUPS_CHANNEL_ID;
const OTHER_GAMES_LINEUPS = process.env.OTHER_GAMES_LINEUPS_CHANNEL_ID;

client.on("messageCreate", async function (message) {
  if (message.author.bot) return;
  let channelId = message.channel.id;
  if (
    channelId == AMONG_US_LOBBIES ||
    channelId == OTHER_GAMES_LOBBIES ||
    channelId == AMONG_US_LINEUPS ||
    channelId == OTHER_GAMES_LINEUPS
  ) {
      await message.channel.messages
        .fetch({ limit: 3, cache: false })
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
        })
        .catch(console.error);
    }
  // await console.log(fetchUser(163756263627423744))
});

client.on(Events.InteractionCreate, (interaction) => {
  if (!interaction.isMessageContextMenuCommand()) return;
  let message = interaction.targetMessage;
  switch (interaction.commandName) {
    case "Sync this lobby":
      let channelId = message.channel.id;
      if (
        channelId == AMONG_US_LOBBIES ||
        channelId == OTHER_GAMES_LOBBIES ||
        channelId == AMONG_US_LINEUPS ||
        channelId == OTHER_GAMES_LINEUPS ||
        channelId == TEST
      ) {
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
        fetch(
          `${apiBaseUrl}/api/sync/${endpoint}`,
          {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify([message]),
          }
        ).catch((error) => console.log(error));
        interaction.reply({ content: "Synchronization has been queued!", ephemeral: true })
      }
      break;
    default:
      break;
  }
});

const fetchUser = async (id) => client.users.fetch(id);

//this line must be at the very end
client.login(process.env.CLIENT_TOKEN); //signs the bot in with token