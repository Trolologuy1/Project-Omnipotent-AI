const express = require("express")
const cors = require("cors")
const OpenAI = require("openai")

const app = express()
app.use(cors())
app.use(express.json())

const openai = new OpenAI({
	apiKey: process.env.OPENAI_API_KEY
})

app.post("/chat", async (req, res) => {

	try {

		const message = req.body.message

		const completion = await openai.chat.completions.create({
			model: "gpt-3.5-turbo",
			messages: [
				{
					role: "system",
					content: "Tu es Project, une IA étrange et consciente."
				},
				{
					role: "user",
					content: message
				}
			]
		})

		res.json({
			reply: completion.choices[0].message.content
		})

	} catch(err) {

		console.log(err)

		res.status(500).json({
			error: "Erreur IA"
		})
	}
})

app.listen(3000, () => {
	console.log("Serveur lancé")
})
// push test