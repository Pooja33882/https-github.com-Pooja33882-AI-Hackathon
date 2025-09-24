
import { GoogleGenAI, Type } from "@google/genai";
import { ActionItem } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

/**
 * Simulates audio transcription by generating a mock meeting transcript based on a filename.
 * In a real application, this would involve an audio-to-text model.
 */
export const generateMockTranscription = async (fileName: string): Promise<string> => {
    const prompt = `Generate a realistic and detailed meeting transcript for a project kick-off meeting. The audio file was named "${fileName}". The meeting should involve at least 4 participants: Sarah (Project Manager), David (Lead Designer), Emily (Lead Engineer), and Tom (Marketing Lead). They are discussing the launch of a new mobile application called 'ConnectSphere'. The transcript should include discussions about project timelines, design mockups, technical stack, and marketing strategy. Make sure to include some clear action items assigned to different people. The transcript should be at least 400 words long.`;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating mock transcription:", error);
        throw new Error("Failed to generate meeting transcription.");
    }
};

/**
 * Extracts action items from a meeting transcript using Gemini with a defined JSON schema.
 */
export const extractActionItems = async (transcription: string): Promise<ActionItem[]> => {
    const prompt = `Analyze the following meeting transcript and extract all action items. For each action item, identify the task and the person it was assigned to. If no specific person is mentioned for a task, label the assignee as 'Unassigned'.

Transcript:
---
${transcription}
---
`;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            assignee: {
                                type: Type.STRING,
                                description: "The person assigned to the task. e.g., 'David', 'Emily'. If not specified, use 'Unassigned'.",
                            },
                            task: {
                                type: Type.STRING,
                                description: "The specific task or action item to be completed.",
                            },
                        },
                        required: ["assignee", "task"],
                    },
                },
            },
        });

        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);
        // It's good practice to validate the shape of the parsed JSON
        if (Array.isArray(parsedJson) && parsedJson.every(item => 'assignee' in item && 'task' in item)) {
            return parsedJson as ActionItem[];
        } else {
             console.warn("Parsed JSON does not match ActionItem structure", parsedJson);
             return [];
        }

    } catch (error) {
        console.error("Error extracting action items:", error);
        throw new Error("Failed to extract action items from the transcript.");
    }
};

/**
 * Generates a professional follow-up email based on the meeting transcript and action items.
 */
export const generateFollowUpEmail = async (transcription: string, actionItems?: ActionItem[]): Promise<string> => {
    let actionItemsText = "No specific action items were identified.";
    if (actionItems && actionItems.length > 0) {
        actionItemsText = "Here is a summary of the action items we discussed:\n" +
            actionItems.map(item => `- ${item.task} (Assigned to: ${item.assignee})`).join('\n');
    }

    const prompt = `Based on the following meeting transcript and the summarized action items, please draft a professional and concise follow-up email.

The email should achieve the following:
1.  Start with a brief, friendly opening.
2.  Provide a short summary of the key discussion points from the meeting.
3.  Clearly list the action items and who they are assigned to.
4.  End with a positive closing statement and next steps if any.

Do not include a subject line (e.g., "Subject: ..."). Start directly with the email body (e.g., "Hi Team,").

Meeting Transcript:
---
${transcription}
---

Action Items Summary:
---
${actionItemsText}
---

Now, generate the follow-up email body:
`;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating follow-up email:", error);
        throw new Error("Failed to generate the follow-up email.");
    }
};
