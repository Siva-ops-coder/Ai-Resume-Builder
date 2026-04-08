import OpenAI from "openai";

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `
Generate a professional ATS-friendly resume.

Name: ${body.name}
Education: ${body.education}
Skills: ${body.skills}
Projects: ${body.projects}
Experience: ${body.experience}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    });

    return Response.json({
      resume: response.choices[0].message.content,
    });

  } catch (error: any) {
    console.error("ERROR:", error);

    // 🔥 fallback response (VERY IMPORTANT)
    return Response.json({
      resume: `
Name: ${body?.name}

Education:
${body?.education}

Skills:
${body?.skills}

Projects:
${body?.projects}

Experience:
${body?.experience}

(Note: AI temporarily unavailable, basic resume generated)
      `,
    });
  }
}