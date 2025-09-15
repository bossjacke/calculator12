function Add(a,b){
   var sum1 = a+b;
   return (
    <>
     <h1> {sum1} </h1>
    </>
   )
}
function sub(){
   var sum2 = a-b;
   return (
    <>
      <h1> {sum2} </h1>
    </>
   )
}
function Multipul(a,b){
    var sum3 = a*b;
    return (
     <>
      <h1> {sum3} </h1>
     </>
    )
 }
 function Divaid(a,b){
    var sum4 = a%b;
    return (
     <>
      <h1> {sum4} </h1>
      
     </>
    )
 }
export default Add;
export {Add,sub,Multipul,Divaid};