/* function showTime() {
  document.getElementById('currentTime').innerHTML =
    new Date().toUTCString();
}
showTime();
setInterval(showTime, 1000);
*/
function gradepoint(marks){
 let gp;
  if(marks>135 && marks<=150){
    gp=10;
  }
  else if(marks>120 && marks<=135){
    gp=9;
  }
else if(marks>105 && marks<=120){
    gp=8;}
else if(marks>90 && marks<=105){
    gp=7;
  }
else if(marks>75 && marks<=90){
    gp=6;
  }
else if(marks>60 && marks<=75){
    gp=5;
  }
else if(marks>45 && marks<=60){
    gp=4;
  }
else if(marks>30 && marks<=45){
    gp=3;
}
else if(marks>15 && marks<=30){
    gp=2;
  }
  else if(marks>0 && marks<=15){
    gp=1;
  }
  else{
    gp=0;
  }

  return gp;
}
function gp_mc(marks){
  let gradepoint;
  if(marks>90 && marks<=100){
    gradepoint=10;
  }
 else if(marks>80 && marks<=90){
    gradepoint=9;
  }
 else if(marks>70 && marks<=80){
    gradepoint=8;
  }
 else if(marks>60 && marks<=70){
    gradepoint=7;
  }
else if(marks>50 && marks<=60){
    gradepoint=6;
  }
 else if(marks>40 && marks<=50){
    gradepoint=5;
  }
 else if(marks>30 && marks<=40){
    gradepoint=4;
  }
 else if(marks>20 && marks<=30){
    gradepoint=3;
  }
 else if(marks>10 && marks<=20){
    gradepoint=2;}
 else if(marks>0 && marks<=10){
    gradepoint=1;
  }
  else{
    gradepoint=0;
  }
  return gradepoint;
}


function strw_trc(marks){
 let gp;
  if(marks>45 && marks<=50){
    gp=10;
  }
  else if(marks>40 && marks<=45){
    gp=9;
  }
else if(marks>35 && marks<=40){
    gp=8;}
else if(marks>30 && marks<=35){
    gp=7;
  }
else if(marks>25 && marks<=30){
    gp=6;
  }
else if(marks>20 && marks<=25){
    gp=5;
  }
else if(marks>15 && marks<=20){
    gp=4;
  }
else if(marks>10 && marks<=15){
    gp=3;
}
else if(marks>5 && marks<=10){
    gp=2;
  }
  else if(marks>0 && marks<=5){
    gp=1;
  }
  else{
    gp=0;
  }

  return gp;
}

function calculateSum() {
  let maths = Number(document.getElementById('maths').value);
  let oops = Number(document.getElementById('oops').value);
let ds = Number(document.getElementById('ds').value);
let ca = Number(document.getElementById('ca').value);
let de = Number(document.getElementById('de').value);
let strw = Number(document.getElementById('strw').value);
let trc = Number(document.getElementById('trc').value);
let gp_maths=gp_mc(maths);

let gp_oops=gradepoint(oops);
let gp_ds=gradepoint(ds);
let gp_ca=gp_mc(ca);
let gp_de=gradepoint(de);
let gp_strw=strw_trc(strw); 
let gp_trc=gp_mc(trc);
maths=gp_maths*4;
oops=gp_oops*4;
ds=gp_ds*6;
ca=gp_ca*4;
de=gp_de*4;
strw=gp_strw*1;
trc=gp_trc*1;
/* document.getElementById('m').innerHTML=gp_maths; */



  let sum = maths + oops+ds+ca+de+strw+trc;
  /* document.getElementById('hello').innerHTML=sum; */
  let sgpa=sum/24;
  document.getElementById('sgpa').innerHTML="sgpa is "+ sgpa;

}
