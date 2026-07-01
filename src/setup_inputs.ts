
import './style.css'
const imported_module = await import('./imports.ts');
await imported_module.job_titles_loaded;

const { interests, job_titles_single } = imported_module;

const MIN_VALUE=0;
const MAX_VALUE=20;

//Make sure RIASEC inputs are within valid range.
function check_valid_input(number_input:HTMLInputElement)
{
  const current_value = number_input.valueAsNumber;
  if(!isNaN(current_value) && current_value < MIN_VALUE) 
  {
    number_input.value = MIN_VALUE.toString();
    console.warn(`${number_input.id} reset to minimum allowed: ${MIN_VALUE}`);
  }
  else if(!isNaN(current_value)&&current_value>MAX_VALUE)
  {
    number_input.value=MAX_VALUE.toString();
    console.warn(`${number_input.id} reset to minimum allowed: ${MAX_VALUE}`);
  }
}
function setup_inputs()
{

  //Create input for each RIASEC interest
  for(let interest of interests)
  {
    const interest_lower=interest.toLowerCase();

    let input_div=document.createElement("div");
    onet_div.appendChild(input_div);
    input_div.classList.add("form-floating","mb-3");

    //Create input and set the inital value to 10
    let input=document.createElement("input");
    input_div.appendChild(input);
    input.type="number";
    input.value="10";
    input.required=true;
    input.id=interest_lower;
    input.classList.add("form-control");
    input.placeholder="0";
    input.addEventListener('input',()=>check_valid_input(input));

    //Add label for input
    let label=document.createElement("label");
    input_div.appendChild(label);
    label.innerHTML=`${interest} (${MIN_VALUE}-${MAX_VALUE})`;
    label.htmlFor=interest_lower;
  }

  //Add all job titles to jobs_datalist.
  for(let i=0;i<job_titles_single.length;i++)
  {
    let option:HTMLOptionElement=document.createElement("option");
    jobs_datalist.appendChild(option);
    option.value=job_titles_single[i];
  }
}
let jobs_datalist=document.getElementById("jobs") as HTMLDataListElement;
let onet_div=document.getElementById("onet_div") as HTMLDivElement;
setup_inputs();

