const axios = require('axios');

const processStudentWriting = async (imageUrl) => {
  const apiKey = process.env.GROK_API_KEY;
  
  if (!apiKey || apiKey === 'your_grok_api_key') {
    console.warn('Grok API key is missing. Returning mock data.');
    return {
      originalText: "This is a mock of the original handwritten text extracted from the image.",
      improvedText: "This is a mock of the AI-improved and polished version of the student's writing."
    };
  }

  try {
    // Note: Adjusting the payload based on Grok API's expected format for Vision/Text
    // This is a generic representation of an AI vision request
    const response = await axios.post('https://api.x.ai/v1/chat/completions', {
      model: "grok-vision-beta", // Hypothetical vision model name
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Please extract the text from this handwritten image and then provide a separate, improved and polished version of it for a student portfolio." },
            { type: "image_url", image_url: { url: imageUrl } }
          ]
        }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    // Parsing logic would depend on the exact structure returned by Grok
    // For now, we assume a structured response or parse it from the content
    const content = response.data.choices[0].message.content;
    
    // Simplistic parsing (assuming the AI follows instructions)
    // In a real scenario, we might use multiple prompts or regex
    return {
      originalText: content, // Placeholder: extraction logic needs to be robust
      improvedText: content  // Placeholder: improvement logic needs to be robust
    };
  } catch (error) {
    console.error('Error calling Grok API:', error.response ? error.response.data : error.message);
    throw new Error('AI processing failed');
  }
};

module.exports = { processStudentWriting };
