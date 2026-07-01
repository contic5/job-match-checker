
const imported_module = await import('./imports.ts');
await imported_module.job_titles_loaded;

const {interests,GEMINI_KEY } = imported_module;
import { GoogleGenAI } from "@google/genai";

import {job_match_json_schema} from "./job_match_schema.ts"
import { display_results,display_loading } from "./manage_display.ts";

const ai = new GoogleGenAI({apiKey: GEMINI_KEY});
async function handle_prepared_input()
{
  console.log("Getting response from Google Gemini.");

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prepared_input,
    config: {
    thinkingConfig: {
      thinkingBudget: 0, // or 0 to disable thinking
    },
    responseMimeType: "application/json",
    responseSchema: job_match_json_schema,
  },
  });

  json_result=JSON.parse(response.text as string);
  display_results(target_job,json_result);
}
export function handle_submit(event:Event)
{
  event.preventDefault();

  //Get the target job the user entered
  const target_job_element=document.getElementById("target_job") as HTMLInputElement;
  target_job=target_job_element.value;
  const interests_lower=interests.map(interest=>interest.toLowerCase());

  //The input that will be sent to Google Gemini
  prepared_input="";

  //Get job title
  prepared_input=`I am interested in becoming a ${target_job}. My RIASEC scores are as follows:\n`;
  //Get each interest score
  for(let i=0;i<interests.length;i++)
  {
    let score_element=document.getElementById(interests_lower[i]) as HTMLInputElement;
    let score=parseInt(score_element.value);
    prepared_input+=`${interests[i]}: ${score}\n`;
  }
  prepared_input+="How good of a fit am I for this job?"
  console.log(prepared_input);

  //Run Google Gemini and display loading if running gemini, otherwise display a stored result right away.
  if(running_gemini)
  {
    handle_prepared_input();
    display_loading();
  }
  else
  {
    console.warn("Using Stored Google Gemini Response.")
    display_results(target_job,json_result);
  }
}

const running_gemini=false;
let target_job="Actor";

let prepared_input="";

let json_result: any = {
    "match_score": 60,
    "positives": "Your Artistic score of 10 matches the primary interest area for Actors, meaning you likely possess the creativity, self-expression, and appreciation for the arts required for the craft. Your equal Social and Enterprising scores also support the networking, collaboration, and self-promotional aspects of an acting career.",
    "areas_to_improve": "Because your RIASEC profile is completely flat with equal scores of 10 across all six areas, you lack a clear vocational differentiation. To succeed as an actor, you will need to actively channel and prioritize your Artistic, Social, and Enterprising interests over your Realistic, Investigative, and Conventional interests, as acting demands high emotional expression and adaptability rather than structured routine or scientific analysis."
};
export default handle_submit;