import {get_data} from './read_excel.ts';

export const interests:string[]=["Realistic","Investigative","Artistic","Social","Enterprising","Conventional"];

export const GEMINI_KEY = import.meta.env.VITE_GEMINI; 

export let job_titles:string[]=[];
export let job_info:any[]=[];

let load_data_promise: Promise<void> | null = null;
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
    })();

    return load_data_promise;
}

export const job_titles_loaded = load_data();