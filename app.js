// 1. YOUR SECRET API KEYS (Keep these inside the quotation marks)
const GEMINI_API_KEY = "AIzaSyCWiDUckmTiUA50Lkh4iLGABCmYGSVUD9g";
const ELEVENLABS_API_KEY = "sk_72c38b0928b6ec6e27925ecde86078154153ed117d1850cc";
const VOICE_ID = "6AUOG2nbfr0yFEeI0784";

// 2. THE ELEVENLABS TEACHER VOICE FUNCTION
async function speakLikeATeacher(textToSpeak) {
  try {
    const response = await fetch(`https://elevenlabs.io{VOICE_ID}/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY
      },
      body: JSON.stringify({
        text: textToSpeak,
        model_id: "eleven_monolingual_v1",
        voice_settings: { stability: 0.5, similarity_boost: 0.75 }
      })
    });

    if (!response.ok) throw new Error("Voice API error");

    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    audio.play();
  } catch (error) {
    console.error("Voice output failed:", error);
  }
}

// 3. THE GOOGLE AI STUDIO CAMERA SCANNING FUNCTION
async function scanHomeworkWithGemini(base64Image, mimeType) {
  try {
    // This is the hidden system prompt that forces Gemini to act like a Cambridge teacher
    const systemInstruction = "You are a friendly Cambridge primary school teacher named Professor Spark. Analyze the math or science question in this image. Do not give the raw answer immediately. Explain it in 3 simple, encouraging steps using British terminology (Maths, Sum, Full stop). Keep sentences short for an 8-year-old.";

    const url = `https://googleapis.com{GEMINI_API_KEY}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: systemInstruction },
            { inlineData: { mimeType: mimeType, data: base64Image } }
          ]
        }]
      })

  