const student=[
  {
      name:"Aryan",
      marks:[90,80,70]
  },

  {
      name:"Arman",
      marks:[60,50,40]
  },
  {
      name:"Naresh",
      marks:[97,98,100]
  },

]

// CalclulateAvg
function calulateAvg(mark){
  let avg=0;
 let sum = mark.reduce((acc,value)=>{
   return  acc+value;
  },0);
  avg=sum/mark.length;
  return avg;
}

// AssignGrade
 function Grade(avg){
  if(avg>=90){
    return "A";
  }
  else if(avg>=75){
    return "B";
  }
  else if(avg>=60){
    return "C";
  }
  else{
    return "F";
  }
 }

student.forEach((s)=>{
  let avg=calulateAvg(s.marks)
  console.log(`${s.name}: Avg =  ${avg.toFixed(2)}:Grade = ${Grade(avg)}`)

})