
const imported_module = await import('./imports.ts');
await imported_module.job_titles_loaded;

const {interests,GEMINI_KEY } = imported_module;

export function handle_submit(event:Event)
{
  console.log("Handle Submit");
  event.preventDefault();

  const target_job=document.getElementById("target_job")?.ariaValueMax;
  const interests_lower=interests.map(interest=>interest.toLowerCase());

  prepared_input="";
  prepared_input=`I am interested in becoming a ${target_job}. My RIASEC scores are as follows:\n`;
  for(let interest of interests_lower)
  {
    let score_element=document.getElementById(interest) as HTMLInputElement;
    let score=parseInt(score_element.value);
    prepared_input+=`${interest}: ${score}\n`;
  }
  prepared_input+="How good of a fit am I for this job?"
  console.log(prepared_input);
}

let prepared_input="";
export default handle_submit;