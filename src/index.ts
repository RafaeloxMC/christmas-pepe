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

app.command("/add-to-christmas-tree", async ({ command, ack, say }) => {
	await ack();
	const text = command.text;
	const x = text.split(" ")[0];
	const y = text.split(" ")[1];
	const message = text.split(" ").slice(2).join(" ");

	const response = await fetch(
		"https://decorate-xvcfs-christmas-tree.vercel.app/api/v1/gifts/submit",
		{
			method: "POST",
			body: JSON.stringify({
				name: command.user_name,
				message,
				picture: `gift${Math.floor(Math.random() * 3) + 1}.png`,
				x,
				y,
			}),
		},
	);

	if (response.ok)
		await say(
			`<@${command.user_id}> - Added your message! Check it out at https://decorate-xvcfs-christmas-tree.vercel.app/!`,
		);
	else
		await say(
			`<@${command.user_id}> - Couldn't add your message! X: ${x} Y: ${y} Message: ${message} Response: ${response.status} - ${response.statusText}`,
		);
});

export default { fetch: receiver.fetch };
