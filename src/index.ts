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
	const text = command.text;
	const x = text.split(" ")[0];
	const y = text.split(" ")[1];
	const message = text.split(" ").slice(2).join(" ");

	await respond(`Under Construction! X: ${x} Y: ${y} Message: ${message}`);
});

export default { fetch: receiver.fetch };
