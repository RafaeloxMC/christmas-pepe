import { App } from "@slack/bolt";
import { VercelReceiver } from "@vercel/slack-bolt";
import { config } from "dotenv";

config();

const receiver = new VercelReceiver();

const app = new App({
	token: process.env.SLACK_BOT_TOKEN!,
	signingSecret: process.env.SLACK_SIGNING_SECRET!,
	receiver,
	deferInitialization: true,
});

app.command("/add-to-christmas-tree", async ({ command, ack, respond }) => {
	await ack();
	await respond(`Under Construction!`);
});

export default { fetch: receiver.fetch };
