//Add one dot every second until there are three dots. Then get rid of all dots.
function increase_dots()
{
  dots=(dots+1)%4;
  document.getElementById("loading_status")!.innerHTML=`Loading${".".repeat(dots)}`;
}

//Display the loading div
export function display_loading()
{
  document.getElementById("job_form_div")!.style.display="none";
  document.getElementById("loading_div")!.style.display="inline";
  document.getElementById("loading_status")!.innerHTML=`Loading`;
  interval=setInterval(increase_dots,1000);
}

//Display the results
export function display_results(target_job:string,json_result:any)
{

  let form_title=document.getElementById("form_title") as HTMLHeadingElement;
  form_title.innerHTML=`${target_job} Job Match Results`;

  //Hide job form div and loading div
  document.getElementById("job_form_div")!.style.display="none";
  document.getElementById("loading_div")!.style.display="none";
  document.getElementById("results")!.style.display="inline";

  //Add the match score, positives and areas to improve to the HTML elements.

  let match_score_p=document.getElementById("match_score");
  let match_score=json_result["match_score"];
  match_score_p!.innerHTML=`${match_score}/100`;

  let positives_p=document.getElementById("positives");
  positives_p!.innerHTML=json_result["positives"];

  let areas_to_improve_p=document.getElementById("areas_to_improve");
  areas_to_improve_p!.innerHTML=json_result["areas_to_improve"];
}

//Hide the results form and show the job form.
export function reset_form()
{
  document.getElementById("job_form_div")!.style.display="inline";
  document.getElementById("loading_div")!.style.display="none";
  document.getElementById("results")!.style.display="none";
}

let interval=null;
let dots=0;