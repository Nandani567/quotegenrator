export type Quote={
    _id:string,
    content:string,
    author:string
}

export async function getRandomQuote():Promise<Quote>{
    const response=await fetch('https://api.quotable.io/random');

    if(!response.ok){
        throw new Error('Failed to fetch quote');
    }
    return response.json();
}
    
   
        