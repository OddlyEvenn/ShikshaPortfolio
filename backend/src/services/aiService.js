const axios = require('axios');

const processStudentWriting = async (imageUrl) => {
  const apiKey = process.env.GROK_API_KEY;
  const model = process.env.GROK_MODEL;
  
  if (!apiKey || apiKey === 'your_grok_api_key' || !model) {
    console.warn('Grok API is not configured. Returning mock data.');
    // Mock extracted text for handwritten samples
    const mockOriginals = [
        "The sun is shining today. I want to play in the park with my frends. We will have fun und run fast.",
        "My favorit subject is math. I love numbers and solving big problems. I want to be an enginer when I grow up.",
        "Today we lernt about plant life. Trees give us oxygen and fruit. We must protct our nature for futur."
    ];
    
    // Mock improved text
    const mockImprovements = [
        "The sun is shining brightly today. I am excited to play in the park with my friends. We plan to have a wonderful time running fast and playing together.",
        "Mathematics is my favorite subject. I have a passion for numbers and enjoy the challenge of solving complex problems. My dream is to become an engineer when I grow up.",
        "Today, we learned about the fascinating cycle of plant life. Trees are essential as they provide us with oxygen and food. It is our responsibility to protect nature for future generations."
    ];

    const idx = Math.floor(Math.random() * mockOriginals.length);

    return {
      originalText: mockOriginals[idx],
      aiImprovedText: mockImprovements[idx],
      success: true
    };
  }

  try {
    // Note: Adjusting the payload based on Grok API's expected format for Vision/Text
    // This is a generic representation of an AI vision request
    const response = await axios.post('https://api.x.ai/v1/chat/completions', {
      model,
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
      aiImprovedText: content  // Placeholder: improvement logic needs to be robust
    };
  } catch (error) {
    const details = error.response ? error.response.data : error.message;
    console.error('Error calling Grok API:', details);
    if (details && details.error && String(details.error).includes('Model not found')) {
      console.warn('Falling back to mock data due to invalid Grok model.');
      const mockOriginals = [
        "The sun is shining today. I want to play in the park with my frends. We will have fun und run fast.",
        "My favorit subject is math. I love numbers and solving big problems. I want to be an enginer when I grow up.",
        "Today we lernt about plant life. Trees give us oxygen and fruit. We must protct our nature for futur."
      ];
      const mockImprovements = [
        "The sun is shining brightly today. I am excited to play in the park with my friends. We plan to have a wonderful time running fast and playing together.",
        "Mathematics is my favorite subject. I have a passion for numbers and enjoy the challenge of solving complex problems. My dream is to become an engineer when I grow up.",
        "Today, we learned about the fascinating cycle of plant life. Trees are essential as they provide us with oxygen and food. It is our responsibility to protect nature for future generations."
      ];
      const idx = Math.floor(Math.random() * mockOriginals.length);

      return {
        originalText: mockOriginals[idx],
        aiImprovedText: mockImprovements[idx],
        success: true,
        mocked: true
      };
    }
    throw new Error('AI processing failed');
  }
};

module.exports = { processStudentWriting };
