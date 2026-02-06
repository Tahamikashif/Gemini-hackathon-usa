const { GoogleGenerativeAI } = require('@google/generative-ai');

// Function to test the API key
async function testKey() {
    const apiKey = 'AIzaSyA4tbJ8YvO2g5LlYFSXrzAO16t84avCIUE'; // Hardcoded for testing script only
    console.log(`Testing API Key: ${apiKey.substring(0, 10)}...`);

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    try {
        const prompt = 'Say "Hello, World!" if this API key is working.';
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log('Success! API Response:', text);
    } catch (error) {
        console.error('API Key Validation Failed:', error.message);
        if (error.message.includes('403')) {
            console.error('Reason: Permission Denied or Quota Exceeded.');
        } else if (error.message.includes('404')) {
            console.error('Reason: Model not found (check model name).');
        }
    }
}

testKey();
