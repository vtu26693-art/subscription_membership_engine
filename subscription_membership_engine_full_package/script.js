function login()
{
let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user=="admin" && pass=="1234")
{
document.getElementById("result").innerHTML="Login Successful";
}
else
{
document.getElementById("result").innerHTML="Invalid Login";
}
}

function subscribe(plan)
{
let message="";

if(plan=="Basic")
{
message="Basic Plan Activated - Access to limited content";
}

if(plan=="Premium")
{
message="Premium Plan Activated - Access to videos + downloads";
}

if(plan=="Enterprise")
{
message="Enterprise Plan Activated - Full access + support";
}

document.getElementById("result").innerHTML=message;
}
