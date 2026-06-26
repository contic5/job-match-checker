import './style.css'
const GEMINI_KEY = import.meta.env.VITE_GEMINI; 
const interests:string[]=["Realistic","Investigative","Artistic","Social","Enterprising","Conventional"];

console.log(`Gemini Key ${GEMINI_KEY}`);

const MIN_VALUE=0;
const MAX_VALUE=20;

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
  for(let interest of interests)
  {
    const interest_lower=interest.toLowerCase();

    let input_div=document.createElement("div");
    onet_div.appendChild(input_div);
    input_div.classList.add("form-floating","mb-3");

    let input=document.createElement("input");
    input.type="number";
    input.id=interest_lower;
    input_div.appendChild(input);
    input.classList.add("form-control");
    input.placeholder="0";
    input.addEventListener('input',()=>check_valid_input(input));

    let label=document.createElement("label");
    label.innerHTML=`${interest} (${MIN_VALUE}-${MAX_VALUE})`;
    input_div.appendChild(label);
    label.htmlFor=interest_lower;
  }
}
let onet_div=document.getElementById("onet_div") as HTMLDivElement;
setup_inputs();

