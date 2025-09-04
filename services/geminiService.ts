
import { GoogleGenAI, Type } from "@google/genai";
import type { PortfolioData } from '../types';

const RESUME_TEXT = `
OSEI ALBERT
albertosei567@gmail.com | 0555265871 | LinkedIn: https://www.linkedin.com/in/osei-albert-placeholder

PROFILE
I am a self-motivated recent graduate with a degree in Economics and I am passionate about entering the business sector. My academic background has equipped me with strong skills in economic analysis, statistical methods, and public finance. I am recognized for my excellent communication, teamwork, and leadership abilities. I excel in dynamic, results-driven environments and am eager to leverage my skills and education to drive growth and deliver outstanding results in the business industry.

EDUCATION
B.A. Economics, Kwame Nkrumah University of Science and Technology (KNUST), Kumasi, Ghana
W.A.S.S.C.E (General Art), Pentecost Senior High School, Bermang

WORK EXPERIENCE
Sales Boy, Winifred Nsiah Enterprise, Adum (2020 - 2024)
- Assisted in sales operations and customer service.
- Conducted market research and marketing strategies to increase sales.
- Developed customer relationships to boost loyalty and repeat business.

VOLUNTEER EXPERIENCE
Digital Media Expert, United Nations Students' Association, KNUST (2021 - 2023)
- Managed all digital media products including graphic design, flyers, and social media handling.
- Enhanced the digital presence of the association through innovative media strategies.

YOUTUBE CONTENT CREATOR
- Henrys Art Photoshop: Teach graphic design with a focus on Christian and religious themes.
- Flyer Fusion Design: Tutorials on graphic design elements and principles.
- Harmonic Music: Create AI-generated music with melodies and lyrics videos.

SKILLS AND ABILITIES
- Technical Skills: Graphic Design, SPSS, Excel, and other basic applications.
- Soft Skills: Teamwork.
- Languages: English (Proficient), Twi (Native).
`;

const MASTER_PROMPT = `
Based on the provided resume for Osei Albert, generate a complete JSON object for his professional portfolio website. The niche is "Digital Media & Graphic Design Specialist". The tone should be professional, creative, and confident.

The JSON object must strictly adhere to the provided schema. Do not add any extra text, markdown, or explanations outside of the JSON object.

Follow these instructions for each section:

1.  **Homepage Copy**: Write high-converting homepage copy.
    - Hero: A powerful headline, an engaging subhead, and a clear call-to-action button text.
    - Testimonials: Create 3 plausible and positive testimonials from fictional clients (e.g., small business owner, event organizer).
    - FAQs: Create 4 relevant frequently asked questions and concise answers about his services.
    - Final CTA: A compelling headline and button text for the final call-to-action section.

2.  **About Page Copy**: Write a ~200-word "About Me" text in a friendly but professional tone. It should cover who Osei is (blending his Economics background with his creative passion), his mission, why he loves this work, and a trust-building statement about his unique approach.

3.  **Services Page Packages**: Define 3 distinct service packages: 'Brand Starter Kit', 'Social Media Pro', and 'Complete Digital Presence'. For each:
    - Name: Use the provided names.
    - Features: List 3 specific, valuable features.
    - Outcome: Describe the primary benefit for the client in one sentence.
    - Price: Use a placeholder like "Starting at $XXX".
    - CTA: Use a clear call-to-action like "Get Started" or "Book a Consultation".

4.  **SEO Meta**: Write an SEO title (max 60 chars) and meta description (max 155 chars) targeting the primary keyword "Graphic Designer Ghana".

5.  **Form Auto-Reply**: Write a short, friendly, and professional auto-reply message for a contact form submission. Thank the user, state you'll reply within 24 business hours, and include a placeholder for a booking link like "[Your Calendly Link]".

6.  **Personal Info**: Extract the following from the resume: Name, Email, Phone, and LinkedIn URL.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    homepage: {
      type: Type.OBJECT,
      properties: {
        hero: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            subhead: { type: Type.STRING },
            cta: { type: Type.STRING },
          },
        },
        testimonials: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              quote: { type: Type.STRING },
              author: { type: Type.STRING },
              company: { type: Type.STRING },
            },
          },
        },
        faqs: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              answer: { type: Type.STRING },
            },
          },
        },
        finalCta: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            cta: { type: Type.STRING },
          },
        },
      },
    },
    aboutPage: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
      },
    },
    servicesPage: {
      type: Type.OBJECT,
      properties: {
        packages: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              features: { type: Type.ARRAY, items: { type: Type.STRING } },
              outcome: { type: Type.STRING },
              price: { type: Type.STRING },
              cta: { type: Type.STRING },
            },
          },
        },
      },
    },
    seo: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
      },
    },
    formAutoReply: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
      },
    },
    personalInfo: {
        type: Type.OBJECT,
        properties: {
            name: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            linkedin: { type: Type.STRING },
        }
    }
  },
};


export async function generatePortfolioContent(): Promise<PortfolioData> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const fullPrompt = `${MASTER_PROMPT}\n\nRESUME:\n${RESUME_TEXT}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: fullPrompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: responseSchema,
    },
  });

  const jsonText = response.text.trim();
  try {
    const parsedData = JSON.parse(jsonText);
    return parsedData as PortfolioData;
  } catch (e) {
    console.error("Failed to parse JSON response:", jsonText);
    throw new Error("Received invalid JSON from the API.");
  }
}
