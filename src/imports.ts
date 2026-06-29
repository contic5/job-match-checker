import {get_data} from './read_excel.ts';

export const interests:string[]=["Realistic","Investigative","Artistic","Social","Enterprising","Conventional"];

export const GEMINI_KEY = import.meta.env.VITE_GEMINI; 

export let job_titles:string[]=[];
export let job_titles_single:string[]=[];
export let job_info:any[]=[];

let load_data_promise: Promise<void> | null = null;

function convert_to_single(job_title:string)
{
    let words=job_title.split(" ");
    for(let i=0;i<words.length;i++)
    {
        if(words[i].substring(words[i].length-1)=="s")
        {
            words[i]=words[i].slice(0,words[i].length-1);
        }
    }
    return words.join(" ");
}
export async function load_data(): Promise<void>
{
    if(load_data_promise)
    {
        return load_data_promise;
    }

    load_data_promise = (async () =>
    {
        job_info=await get_data("Career_Onestop_Info.xlsx","Data");
        job_titles = job_info.map((job: any) => job["Occupation"]);
        for(let job_title of job_titles)
        {
            const job_title_single=convert_to_single(job_title);
            job_titles_single.push(job_title_single);
        }
    })();

    return load_data_promise;
}

export const job_titles_loaded = load_data();