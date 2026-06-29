
const imported_module = await import('./imports.ts');
await imported_module.job_titles_loaded;

const {interests,GEMINI_KEY } = imported_module;
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey: GEMINI_KEY});
async function handle_prepared_input()
{
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash",
    input: prepared_input,
    generation_config: {
      thinking_level: "low",
    },
  });
  console.log(interaction);
  console.log(interaction.output_text);
}
export function handle_submit(event:Event)
{
  console.log("Handle Submit");
  event.preventDefault();

  const target_job=document.getElementById("target_job")?.ariaValueMax;
  const interests_lower=interests.map(interest=>interest.toLowerCase());

  prepared_input="";
  prepared_input=`I am interested in becoming a ${target_job}. My RIASEC scores are as follows:\n`;
  for(let i=0;i<interests.length;i++)
  {
    let score_element=document.getElementById(interests_lower[i]) as HTMLInputElement;
    let score=parseInt(score_element.value);
    prepared_input+=`${interests[i]}: ${score}\n`;
  }
  prepared_input+="How good of a fit am I for this job?"
  console.log(prepared_input);
  handle_prepared_input();
}

let prepared_input="";
export default handle_submit;