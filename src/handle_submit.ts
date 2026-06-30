
const imported_module = await import('./imports.ts');
await imported_module.job_titles_loaded;

const {interests,GEMINI_KEY } = imported_module;
import { GoogleGenAI } from "@google/genai";

import {job_match_json_schema} from "./job_match_schema.ts"

const ai = new GoogleGenAI({apiKey: GEMINI_KEY});
async function handle_prepared_input()
{
  console.log(prepared_input);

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

  console.log("Results");
  console.log(response);
  console.log(`Text ${response.text}`);
  const json_result:object=JSON.parse(response.text as string);
  console.log("JSON Result");
  console.log(json_result);

}
function increase_dots()
{
  dots=(dots+1)%4;
  document.getElementById("loading_status")!.innerHTML=`Loading${".".repeat(dots)}`;
}
function display_loading()
{
  document.getElementById("job_form_div")!.style.display="none";
  document.getElementById("results")!.style.display="inline";
  document.getElementById("loading_status")!.innerHTML=`Loading`;
  interval=setInterval(increase_dots,1000);
}
function display_results()
{
  document.getElementById("results")!.style.display="inline";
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
  //handle_prepared_input();
  display_loading();
}

let interval=null;
let prepared_input="";
let dots=0;
export default handle_submit;