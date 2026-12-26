function success (data){

    return{status : "success" , data}
}
function error(msg){
    return {status : "error" , msg}


}
module.exports = {success,error}