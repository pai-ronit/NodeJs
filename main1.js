const app=require('./app');
const fs=require('fs');
const b=10;
const h=10;
const radius = 10;
const p = 10;
const t= 10;
const r=10;
const circleArea =app.circle(radius);
const triangleArea=app.triangle(b,h);
const simpleInterest = app.SI(p,t,r);
console.log(`Area of Cricle:${circleArea}`);
console.log(`Area of Triangle:${triangleArea}`);
console.log(`Simple Interest:${simpleInterest}`);
const results=`
Area of Cricle:${circleArea}
Area of Triangle:${triangleArea}
Simple Interest:${simpleInterest}
`;
fs.writeFile('results.txt',results,(err)=>{
    if(err){
        console.error('Error writing to file',err);
    }else{
        console.log('Results written to results.txt');
    }
});
fs.readFile('results.txt','utf8',(err,data)=>{
    if(err){
        console.error('Error reading from file',err);
    }else{
        console.log('contents of results.txt');
        console.log(data);
    }
});