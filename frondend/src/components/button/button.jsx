import Add, {sub,Multipul,Divaid} from "../calculator/calcilator"

export default function Button(){
    return(
        <>
         <div>
            <button onClick={Add} > </button>
            <button onClick={sub} > </button>
            <button onClick={Multipul} > </button>
            <button onClick={Divaid} > </button>

         </div>
        </>
    )
};

function Number(){
    return (
        <>
          
        </>
    )
}