import {interests,GEMINI_KEY} from './imports.ts';

export function handle_submit(event:Event)
{
  console.log("Handle Submit");
  event.preventDefault();
}

let prepared_input="";
export default handle_submit;