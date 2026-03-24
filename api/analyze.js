// We increase the size limit so large photos/PDFs don't get blocked
export const config = {
    api: { bodyParser: { sizeLimit: '10mb' } }
};

export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

    const { base64File, mimeType } = req.body;
    
    // Grab the hidden API key from Vercel's secure environment variables
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) return res.status(500).json({ error: "Server missing API key." });

    const promptText = `
        Analyze this university course schedule document. 
        Extract the courses and return ONLY a raw JSON array matching this exact structure:
        [
            { "eventId": "ECE241", "type": "Lecture", "schedules": [{ "dayDesc": "Thursday", "startTime": "8:30 AM", "endTime": "9:29 AM" }] }
        ]
        Rules:
        1. Ensure times use standard AM/PM formatting. 
        2. Match the day of the week from the column or row labels.
        3. If you cannot determine if it is a "Lecture", "Tutorial", or "Lab" from the document, default to "Lecture".
        4. Output ABSOLUTELY NOTHING EXCEPT the JSON array. No explanations, no markdown blocks.
    `;

    try {
        // Make the request to Google from the secure backend
        const googleResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: promptText },
                        { inline_data: { mime_type: mimeType, data: base64File } }
                    ]
                }]
            })
        });

        if (!googleResponse.ok) {
            const errorData = await googleResponse.json();
            return res.status(500).json({ error: `Google API: ${errorData.error?.message || 'Unknown Error'}` });
        }

        const result = await googleResponse.json();
        let aiText = result.candidates[0].content.parts[0].text;
        
        // Extract the JSON safely
        const jsonMatch = aiText.match(/\[[\s\S]*\]/);
        if (!jsonMatch) return res.status(500).json({ error: "AI did not return a valid JSON array." });
        
        // Send the clean data back to the frontend
        res.status(200).json(JSON.parse(jsonMatch[0]));

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}