const fs=require('fs');
const stream=fs.createReadStream('file.csv',{
    encoding:'utf-8'
});
let linecount = 0;
let leftover='';
stream.on('data', (chunk) => {
    console.log("وصل chunk 👇");
    console.log(chunk);

    chunk = leftover + chunk;
    const lines = chunk.split('\n');
    leftover = lines.pop();
    linecount += lines.length;
});


stream.on('end',()=>{
    if(leftover){
        linecount++;

    }
    console.log("line number is:",linecount);

})

stream.on('error',(err)=>{
    console.error(err)
});

