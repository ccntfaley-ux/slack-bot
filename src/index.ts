import { App } from "@slack/bolt";
import { config } from "dotenv";

config();
let world_count = 0
const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,

});
(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        app.logger.info('Event received:', event);
        if (event.channel == process.env.CHANNEL_ID) {
            await say(`<@${event.user}>`)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.message('do a backflip', async ({ message, say }) => {
  // Handle only newly posted messages here
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`nah mate im good`);
    
        }
    app.message('Welcome to the internet', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say('nah mate thats copyrighted, welcome to the slack-net, take a look around')
        }
    });
    app.command('/countplease', async ({ command, ack, respond }) => {
        // Acknowledge command request
        app.logger.info('Event help');
        await ack();
        world_count = world_count + 1
        await respond(`${world_count}`);
        });

    });
  

    app.logger.info('Welcome to the slack-net take a look around');
})();
