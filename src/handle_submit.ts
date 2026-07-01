
const imported_module = await import('./imports.ts');
await imported_module.job_titles_loaded;

const {interests,GEMINI_KEY } = imported_module;
import { GoogleGenAI } from "@google/genai";

import {job_match_json_schema} from "./job_match_schema.ts"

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

  console.log("Response received.");
  console.log(response);
  console.log(`Text ${response.text}`);
  json_result=JSON.parse(response.text as string);
  console.log("JSON Result");
  console.log(json_result);
  display_results();
}
function increase_dots()
{
  dots=(dots+1)%4;
  document.getElementById("loading_status")!.innerHTML=`Loading${".".repeat(dots)}`;
}
function display_loading()
{
  document.getElementById("job_form_div")!.style.display="none";
  document.getElementById("loading_div")!.style.display="inline";
  document.getElementById("loading_status")!.innerHTML=`Loading`;
  interval=setInterval(increase_dots,1000);
}
function display_results()
{
  document.getElementById("job_form_div")!.style.display="none";
  document.getElementById("loading_div")!.style.display="none";
  document.getElementById("results")!.style.display="inline";
  let match_score_p=document.getElementById("match_score");

  let match_score=json_result["match_score"];
  match_score_p!.innerHTML=`${match_score}/100`;

  let positives_p=document.getElementById("positives");
  positives_p!.innerHTML=json_result["positives"];

  let areas_to_improve_p=document.getElementById("areas_to_improve");
  areas_to_improve_p!.innerHTML=json_result["areas_to_improve"];
}
export function reset_form()
{
  document.getElementById("job_form_div")!.style.display="inline";
  document.getElementById("loading_div")!.style.display="none";
  document.getElementById("results")!.style.display="none";
}
export function handle_submit(event:Event)
{
  console.log("Handle Submit");
  event.preventDefault();

  const target_job_element=document.getElementById("target_job") as HTMLInputElement;
  const target_job=target_job_element.value;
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

  if(running_gemini)
  {
    handle_prepared_input();
    display_loading();
  }
  else
  {
    console.warn("Using Sroted Google Gemini Response.")
    display_results();
  }
}

const running_gemini=false;
let interval=null;

let prepared_input="";
let dots=0;
let json_result: any = {
    "match_score": 60,
    "positives": "Your Artistic score of 10 matches the primary interest area for Actors, meaning you likely possess the creativity, self-expression, and appreciation for the arts required for the craft. Your equal Social and Enterprising scores also support the networking, collaboration, and self-promotional aspects of an acting career.",
    "areas_to_improve": "Because your RIASEC profile is completely flat with equal scores of 10 across all six areas, you lack a clear vocational differentiation. To succeed as an actor, you will need to actively channel and prioritize your Artistic, Social, and Enterprising interests over your Realistic, Investigative, and Conventional interests, as acting demands high emotional expression and adaptability rather than structured routine or scientific analysis."
};
export default handle_submit;