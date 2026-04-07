# Lobby Reader

Lobby Reader is a Discord bot designed to read and synchronize lobby information from specific Discord channels to an external API (configurable, by default `http://localhost:5059`). It also provides utility commands for managing server channels.

## Features

- **Automated Message Syncing**: Automatically monitors specified "Lobby" and "Lineup" channels and posts the message content to a local API endpoint.
- **Manual Syncing**:
  - `/synclobbies`: Slash command to manually trigger synchronization of the current channel.
  - **Message Context Menu**: "Sync this lobby" option available on messages in specific channels.
- **Channel Utilities**:
  - `/createbotc`: Automatically creates voice channels required for *Blood on the Clocktower*.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16.11.0 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- A Discord Bot Token (from the [Discord Developer Portal](https://discord.com/developers/applications))

## Installation

1. Clone or download this repository.
2. Navigate to the project directory:
   ```bash
   cd lobby-reader
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## Configuration

The bot uses both a `config.json` file and an `.env` file for configuration.

### 1. `config.json`
Update `config.json` with your Discord application details:
```json
{
  "token": "YOUR_BOT_TOKEN",
  "clientId": "YOUR_CLIENT_ID",
  "guildId": "YOUR_GUILD_ID"
}
```

### 2. Environment Variables (`.env`)
Create a `.env` file in the root directory and add your bot token, API base URL, and channel IDs:
```env
CLIENT_TOKEN=YOUR_BOT_TOKEN
API_BASE_URL=http://localhost:5059
AMONG_US_LOBBIES_CHANNEL_ID=827873567818645534
OTHER_GAMES_LOBBIES_CHANNEL_ID=845662554369818634
AMONG_US_LINEUPS_CHANNEL_ID=845389829087952976
OTHER_GAMES_LINEUPS_CHANNEL_ID=845662640986652672
```

*Note: Ensure that the bot has `Guilds`, `GuildMessages`, and `MessageContent` intents enabled in the Discord Developer Portal.*

## Usage

### 1. Deploy Commands
Before running the bot for the first time or after adding new slash commands, you need to register them with Discord:
```bash
node deploy-commands.js
```

### 2. Start the Bot
Run the bot using the following command:
```bash
npm start
```

## How It Works

- The bot listens for messages in specific channel IDs (hardcoded in `index.js` and `commands/utility/sync.js`).
- When a message is detected in those channels, it sends a POST request to `${API_BASE_URL}/api/sync/synclobbies` or `synclineups`.
- Ensure your backend API is running on the specified `API_BASE_URL` to receive the data.
