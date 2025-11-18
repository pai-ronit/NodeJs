function circle(r){
    return Math.PI*r*r;
}
function triangle(b,h) {
    return 0.5*b*h;
}
function SI(p,t,r){
    return p*t*r/100;
}

module.exports={
   circle,
   triangle,
   SI
};