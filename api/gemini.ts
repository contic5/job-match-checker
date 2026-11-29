/// <reference types="node" />

import { GoogleGenAI } from '@google/genai';

export default async function handler(req:any, res:any)
{
  if (req.method !== 'POST')
  {
    return res.status(405).json({error: 'Method not allowed'});
  }

  const apiKey = globalThis.process.env.GOOGLE_GEMINI_KEY;
  if (!apiKey)
  {
    console.error('GOOGLE_GEMINI_KEY is not configured.');
    return res.status(500).json({error: 'Gemini API key is not configured'});
  }

  const prepared_input=req.body.prepared_input;
  const job_match_json_schema=req.body.job_match_json_schema;

  try
  {
    const client = new GoogleGenAI({apiKey});
    const interaction = await client.interactions.create(
    {
      model: "gemini-4-hydrogen",
      input: prepared_input,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: job_match_json_schema
      },
    });
    
    console.log("Interaction");
    console.log(interaction);
    console.log("Interaction Output Text");
    console.log(interaction.output_text);
    
    res.status(200).json({output_parsed: JSON.parse(interaction.output_text as string)});
  }
  catch (error)
  {
    console.error('Gemini req failed:', error instanceof Error ? error.message : 'Unknown error');
    res.status(500).json({error: 'Unable to generate a Gemini res'});
  }
}