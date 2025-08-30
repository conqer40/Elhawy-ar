
import { GoogleGenAI, Type } from "@google/genai";
import { AlphabetCard } from '../types';

const PREDEFINED_MARKERS = ['letterA', 'letterB', 'letterC', 'letterD', 'letterF'];

export const getAlphabetData = async (): Promise<AlphabetCard[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `Generate a list of 5 animals for the first 5 letters of the Arabic alphabet (أ, ب, ت, ث, ج). For each, provide the Arabic word, its English translation, and a fun fact for a child in Arabic.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              letter: {
                type: Type.STRING,
                description: 'The Arabic letter.',
              },
              word: {
                type: Type.STRING,
                description: 'An Arabic word of an animal starting with that letter.',
              },
              englishWord: {
                type: Type.STRING,
                description: 'The English translation of the word.',
              },
              funFact: {
                type: Type.STRING,
                description: 'A short, simple, fun fact in Arabic about that animal for a child.',
              },
            },
            required: ["letter", "word", "englishWord", "funFact"],
          },
        },
      },
    });

    const parsedData = JSON.parse(response.text);

    return parsedData.map((item: Omit<AlphabetCard, 'marker' | 'imageUrl'>, index: number) => ({
      ...item,
      marker: PREDEFINED_MARKERS[index],
      imageUrl: `https://picsum.photos/seed/${item.englishWord}/400/400`,
    }));

  } catch (error) {
    console.error("Error fetching data from Gemini API:", error);
    // Fallback to static data in case of API error
    return [
        { letter: 'أ', word: 'أسد', englishWord: 'Lion', funFact: 'الأسد هو ملك الغابة!', marker: 'letterA', imageUrl: 'https://picsum.photos/seed/Lion/400/400' },
        { letter: 'ب', word: 'بطة', englishWord: 'Duck', funFact: 'البطة تحب السباحة في الماء.', marker: 'letterB', imageUrl: 'https://picsum.photos/seed/Duck/400/400' },
        { letter: 'ت', word: 'تمساح', englishWord: 'Crocodile', funFact: 'التمساح لديه أسنان كثيرة وحادة.', marker: 'letterC', imageUrl: 'https://picsum.photos/seed/Crocodile/400/400' },
        { letter: 'ث', word: 'ثعلب', englishWord: 'Fox', funFact: 'الثعلب حيوان ذكي وماكر.', marker: 'letterD', imageUrl: 'https://picsum.photos/seed/Fox/400/400' },
        { letter: 'ج', word: 'جمل', englishWord: 'Camel', funFact: 'الجمل يُسمى سفينة الصحراء.', marker: 'letterF', imageUrl: 'https://picsum.photos/seed/Camel/400/400' }
    ];
  }
};
