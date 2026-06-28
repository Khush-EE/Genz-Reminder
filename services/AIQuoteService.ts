import axios from "axios";

const API_KEY = "PASTE_YOUR_API_KEY_HERE";

export const generateQuote = async (
  reminder: string,
  category: string
) => {
  try {
    const prompt = `
Generate one short motivational, cute and romantic reminder quote for:
Reminder: ${reminder}
Category: ${category}

Keep it under 25 words.
Add emojis.
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }
    );

    return (
      response.data.candidates?.[0]?.content
        ?.parts?.[0]?.text ??
      "✨ Take care of yourself today."
    );
  } catch (error) {
    console.log(error);

    return "✨ Take care of yourself today.";
  }
};