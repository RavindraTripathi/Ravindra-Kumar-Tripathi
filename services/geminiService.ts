
import { GoogleGenAI, Type } from "@google/genai";
import { Listing, Category } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * Automatically crawls ALL major Indian official government portals.
   */
  async crawlLatestUpdates(): Promise<Listing[]> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `SYSTEM INSTRUCTION: You are a high-precision aggregator for ALL Indian Government Exam notifications.
        Today's Date: Jan 14, 2026.
        
        SEARCH AND VERIFY TASK:
        Find the latest (released in Jan 2026) notifications from SSC, UPSC, IBPS, RRB, NTA.
        
        STRICT VALIDATION:
        1. ONLY return data from official domains (.gov.in, .nic.in, ibps.in, nta.ac.in).
        2. MANDATORY: The 'applyLink' and 'pdfLink' MUST be full absolute URLs starting with http:// or https://.
        3. DO NOT return relative paths like /api/attachment/ or /docs/.
        4. If a specific PDF link is not found, provide the URL of the official notice board page (e.g., https://ssc.gov.in/).
        
        Search Query: "latest govt notifications ssc upsc jan 2026 official website .gov.in".`,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                organization: { type: Type.STRING },
                releaseDate: { type: Type.STRING, description: 'ISO YYYY-MM-DD' },
                category: { 
                  type: Type.STRING, 
                  enum: ['Jobs', 'AdmitCards', 'Results', 'AnswerKeys', 'Syllabus'] 
                },
                applyLink: { type: Type.STRING, description: 'MUST BE FULL URL starting with https://' },
                pdfLink: { type: Type.STRING, description: 'MUST BE FULL URL starting with https://' }
              },
              required: ['title', 'organization', 'category', 'releaseDate', 'applyLink']
            }
          }
        }
      });

      const text = response.text;
      if (!text) return [];

      const parsed: any[] = JSON.parse(text);
      const officialDomains = ['.gov.in', '.nic.in', 'upsc.in', 'ssc.in', 'ibps.in', 'nta.ac.in', '.edu.in', '.res.in'];
      
      return parsed
        .filter(item => {
          const applyUrl = (item.applyLink || '').toLowerCase();
          const pdfUrl = (item.pdfLink || '').toLowerCase();
          
          // Must be an absolute URL
          const isAbsolute = applyUrl.startsWith('http') || pdfUrl.startsWith('http');
          
          const hasOfficialDomain = officialDomains.some(domain => 
            applyUrl.includes(domain) || pdfUrl.includes(domain)
          );
          
          return isAbsolute && hasOfficialDomain && item.title.length > 8;
        })
        .map((item: any) => ({
          ...item,
          id: `verified-pan-india-${Math.random().toString(36).substr(2, 9)}`,
          isNew: true,
          description: `Verified official notification from ${item.organization} released on ${item.releaseDate}. Please check the official portal for detailed information.`
        })) as Listing[];
    } catch (error) {
      console.error('Multi-body Crawler failed:', error);
      return [];
    }
  }

  async generateMockAutomationUpdate(): Promise<Partial<Listing>> {
    return { title: "" };
  }
}

export const geminiService = new GeminiService();
