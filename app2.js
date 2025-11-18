const EventEmitter=require('events');
const event=new EventEmitter();

event.on('Hello',(name,sem,m1,m2,m3,m4,m5,m6)=>{
    console.log(`Name:${name},Sem:${sem}`);
    const sum =m1+m2+m3+m4+m5+m6;
    console.log(`Total Marks:${sum}`);
    const avg = sum/6;
    console.log(`Average Marks:${avg}`);
});

const userAction=(action,name,sem,m1,m2,m3,m4,m5,m6)=>{
    event.emit(action,name,sem,m1,m2,m3,m4,m5,m6);
};
const simulateAction=()=>{
    userAction('Hello','Alice',3,10,20,30,40,50,60);
};
module.exports=simulateAction