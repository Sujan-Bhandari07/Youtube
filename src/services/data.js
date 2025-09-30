export const api_key = "AIzaSyCdhfUtr2YD0N_cecBZRdOAIMBP802Gfr0"


 export const value_converter =(value)=>{
    if(value >= 1000000){
        return Math.floor(value/1000000) + "M"
    }
    else if( value >= 1000){
         return Math.floor(value/1000) + "K"
    }
    else{
        return value
    }
}