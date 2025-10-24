document.addEventListener("DOMContentLoaded",()=>{

const citySelect=document.getElementById("equalizerCitySelect");
const extraElectricityCanvas=document.getElementById("extraElectricityChart");

const cityExtraData={
    delhi:[500,400,300,350],
    mumbai:[450,350,400,300],
    bengaluru:[300,350,320,300],
    chennai:[320,300,280,310],
    kolkata:[280,300,320,330]
};

const cityLabels={
    delhi:["Connaught Place","South Extension","Rohini","Dwarka"],
    mumbai:["Andheri","Bandra","Colaba","Dadar"],
    bengaluru:["Whitefield","Koramangala","Indiranagar","Jayanagar"],
    chennai:["T.Nagar","Adyar","Velachery","Anna Nagar"],
    kolkata:["Salt Lake","Park Street","Howrah","Garia"]
};

let extraChart;

function loadCity(city){
    if(extraChart) extraChart.destroy();
    extraChart=new Chart(extraElectricityCanvas,{
        type:"bar",
        data:{
            labels: cityLabels[city],
            datasets:[{
                label:"Extra Electricity Needed (kW)",
                data: cityExtraData[city],
                backgroundColor:[
                    'rgba(54,162,235,0.7)',
                    'rgba(255,99,132,0.7)',
                    'rgba(255,206,86,0.7)',
                    'rgba(75,192,192,0.7)'
                ],
                borderColor:[
                    'rgba(54,162,235,1)',
                    'rgba(255,99,132,1)',
                    'rgba(255,206,86,1)',
                    'rgba(75,192,192,1)'
                ],
                borderWidth:1
            }]
        },
        options:{
            responsive:true,
            animation:{duration:1500,easing:'easeOutBounce'},
            plugins:{legend:{display:true,position:'top'}}
        }
    });
}

// Initial load
loadCity(citySelect.value);

// Update chart when city changes
citySelect.addEventListener("change",()=>{
    loadCity(citySelect.value);
});

// Issue Warning Function
window.issueWarning=function(company){
    alert(`Please check outdated equipments of ${company} and minimize electricity wastage. Strict actions will be taken if not addressed.`);
}
});