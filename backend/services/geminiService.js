const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.env.GEMINI_API;

if (!GEMINI_API_KEY) {
  console.error('GEMINI_API environment variable is not set');
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

async function generateWebsite(prompt) {
  if (!genAI) {
    throw new Error('Gemini API key is not configured');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const systemPrompt = `You are an expert web developer. Generate a complete, single-page HTML website based on the user's request. 

Requirements:
1. Create a single, complete HTML file with embedded CSS and JavaScript
2. The HTML should be modern, responsive, and visually appealing
3. Include all CSS within <style> tags in the <head>
4. Include all JavaScript within <script> tags before </body>
5. Use modern CSS (flexbox, grid, animations)
6. Make it professional and polished
7. The website should be fully functional and self-contained
8. Use semantic HTML5 elements
9. Make it mobile-responsive
10. Include smooth animations and transitions

Generate ONLY the HTML code, nothing else. No markdown, no explanations, just the raw HTML.`;

  try {
    const result = await model.generateContent(`${systemPrompt}\n\nUser Request: ${prompt}`);
    const response = await result.response;
    let htmlContent = response.text();

    // Clean up the response - remove markdown code blocks if present
    htmlContent = htmlContent.replace(/```html\n?/g, '').replace(/```\n?/g, '').trim();

    // Ensure it starts with <!DOCTYPE or <html
    if (!htmlContent.startsWith('<!DOCTYPE') && !htmlContent.startsWith('<html')) {
      // Try to extract HTML from the response
      const htmlMatch = htmlContent.match(/<html[\s\S]*<\/html>/i);
      if (htmlMatch) {
        htmlContent = htmlMatch[0];
      }
    }

    return htmlContent;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Failed to generate website: ${error.message}`);
  }
}

async function editWebsite(existingHtml, instruction) {
  if (!genAI) {
    throw new Error('Gemini API key is not configured');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const systemPrompt = `You are assisting with iterative website edits. The user will send an existing HTML document and an instruction.

Rules:
- Return the full updated HTML document (not diffs).
- Keep all existing functionality unless the instruction says otherwise.
- Maintain responsive, accessible design.
- Use embedded <style> and <script> tags (no external assets).
- Never wrap the HTML in markdown fences.
- If the instruction is unclear, make a reasonable assumption and note it in comments.`;

  try {
    const prompt = `${systemPrompt}

Existing HTML:
${existingHtml}

Instruction:
${instruction}`;

    const result = await model.generateContent(prompt);

    const response = await result.response;
    let htmlContent = response.text().trim();

    htmlContent = htmlContent.replace(/```html\n?/g, '').replace(/```\n?/g, '').trim();

    const htmlMatch = htmlContent.match(/<html[\s\S]*<\/html>/i);
    if (htmlMatch) {
      htmlContent = htmlMatch[0];
    }

    if (!htmlContent.startsWith('<!DOCTYPE') && !htmlContent.startsWith('<html')) {
      throw new Error('AI response did not include valid HTML');
    }

    return htmlContent;
  } catch (error) {
    console.error('Gemini edit error:', error);
    throw new Error(`Failed to update website: ${error.message}`);
  }
}

module.exports = { generateWebsite, editWebsite };

