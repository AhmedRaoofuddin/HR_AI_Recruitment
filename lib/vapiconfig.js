import Vapi from "@vapi-ai/web";

let vapiInstance = null;

export const getVapiClient = () => {
  const apiKey = process.env.NEXT_PUBLIC_VAPI_API_KEY;

  if (!apiKey || apiKey === 'placeholder_key') {
    console.warn("⚠️ VAPI API key is missing or using placeholder. Voice interviews will not work.");
    return null;
  }

  if (!vapiInstance) {
    try {
      vapiInstance = new Vapi(apiKey);
    } catch (error) {
      console.error("❌ Failed to initialize VAPI:", error);
      return null;
    }
  }

  return vapiInstance;
};
