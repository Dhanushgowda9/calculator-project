display=(val)=>{
    document.getElementById("result").value+=val;
}
clearScreen=()=>{
    document.getElementById("result").value="";
}
calculate=()=>{
        let res=document.getElementById("result").value;
        let ans=eval(res);
        document.getElementById("result").value=ans;
}
