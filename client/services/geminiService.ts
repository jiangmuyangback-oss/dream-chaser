
const API_URL = 'http://localhost:7777/api';

export const getDreamAnalysis = async (dreamContent: string) => {
  try {
    const response = await fetch(`${API_URL}/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ dreamContent }),
    });

    if (!response.ok) {
      throw new Error('Analysis failed');
    }

    return await response.json();
  } catch (error) {
    console.error("Analysis error:", error);
    return null;
  }
};

export const chatWithAssistant = async (history: { role: 'user' | 'assistant' | 'system', content: string }[], newMessage: string) => {
  try {
    const response = await fetch(`${API_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        history,
        message: newMessage
      }),
    });

    if (!response.ok) {
      // Fallback or error handling
      return "梦境连接不稳定，请稍后再试。";
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error("Chat error:", error);
    return "连接到了梦境的裂缝中，暂时无法收听。请稍后再试。";
  }
};

export const fetchDreams = async () => {
  try {
    const response = await fetch(`${API_URL}/dreams`);
    if (!response.ok) throw new Error('Failed to fetch dreams');
    return await response.json();
  } catch (error) {
    console.error("Fetch dreams error:", error);
    return [];
  }
};

export const saveDream = async (dream: any) => {
  try {
    const response = await fetch(`${API_URL}/dreams`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dream)
    });
    if (!response.ok) throw new Error('Failed to save dream');
    return await response.json();
  } catch (error) {
    console.error("Save dream error:", error);
    return null;
  }
};
