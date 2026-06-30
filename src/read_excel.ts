/*
USAGE

Call await get_data with the target filename.

EXAMPLE
let ride_dictionaries=await get_data("Disneyland Rides.xlsx");

*/

const base_url = import.meta.env.BASE_URL
import readXlsxFile from 'read-excel-file';

export async function handle_data(data:any)
{
    let dictionaries=[];

    for(let i=1;i<data.length;i++)
    {
        let dictionary:Record<any,any>={};
        for(let j=0;j<data[0].length;j++)
        {
            const key=data[0][j];
            dictionary[key]=data[i][j];
        }
        dictionaries.push(dictionary);
    }
    console.log(dictionaries);
    return dictionaries;
}
export async function get_data(target_file:string,sheet_name="Data")
{
    console.log("Awaiting");
    const dictionaries=await fetch(`${base_url}${target_file}`)
    .then(response => response.blob())
    .then(blob => readXlsxFile(blob,{sheet:sheet_name}))
    .then(async(rows) => {
      // `rows` is an array of rows
      // each row being an array of cells
      console.log("Await done");
      const data_inner= await handle_data(rows);
      console.log("Dictionary");
      console.log(data_inner);
      return data_inner;
    })
    console.log(dictionaries);
    return dictionaries;
}