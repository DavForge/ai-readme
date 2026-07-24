import { ProjectOptions, generateFallbackReadme } from './generator';

export async function generateReadmeWithGemini(
  opts: ProjectOptions,
  apiKey?: String
): Promise<String> {
  const key = apiKey || process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

  if (!key || key.trim() === '') {
    return generateFallbackReadme(opts);
  }

  const prompt = `You are an expert technical writer and open source maintainer.
Create a top-tier, highly attractive GitHub README file in ${opts.language === 'fr' ? 'French' : opts.language === 'es' ? 'Spanish' : 'English'} for a project with the following details:

- Project Title: ${opts.title}
- Description: ${opts.description}
- Stack/Type: ${opts.projectType}
- Tone: ${opts.tone}
- Include Badges: ${opts.includeBadges}
- Project Structure / Code Context: ${opts.codeSnippet}
- Project Number: ${opts.projectNumber || 7} (DevForge collection)

Follow these formatting guidelines:
1. Centered header with badges (Shields.io), project name, tagline, demo link.
2. Clear Features table / section with icons.
3. Quick Start guide with clean copyable shell codeblocks.
4. Project Structure ASCII tree section if code context is provided.
5. Tech Stack table or section.
6. License section (MIT DevForge).
Return ONLY the raw markdown content without wrapping code blocks (no \`\`\`markdown framing around the whole output).`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    if (!res.ok) {
      console.warn('Gemini API returned error status:', res.status);
      return generateFallbackReadme(opts);
    }

    const data = await res.json();
    const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (generatedText && generatedText.trim().length > 20) {
      return generatedText.trim();
    }

    return generateFallbackReadme(opts);
  } catch (err) {
    console.error('Error contacting Gemini API:', err);
    return generateFallbackReadme(opts);
  }
}
