let battery = 15;

const batteryText = document.getElementById("batteryText");
const statusText = document.getElementById("statusText");

function updateBattery(){
    batteryText.innerText = battery + "%";

    if(battery <= 10){
        statusText.innerText = "Power Saver Mode";
    }else{
        statusText.innerText = "Normal Mode";
    }
}

setInterval(()=>{
    if(battery > 2){
        battery--;
        updateBattery();
    }
},5000);

updateBattery();