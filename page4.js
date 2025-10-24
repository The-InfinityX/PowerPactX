document.addEventListener("DOMContentLoaded",()=>{

const citySelect=document.getElementById("cfCitySelect");
const carbonCanvas=document.getElementById("carbonChart");

const cityCarbonData={
    delhi:[120,100,80,90],
    mumbai:[100,90,85,95],
    bengaluru:[80,85,70,75],
    chennai:[70,80,75,80],
    kolkata:[60,70,65,75]
};

const cityLabels={
    delhi:["Connaught Place","South Extension","Rohini","Dwarka"],
    mumbai:["Andheri","Bandra","Colaba","Dadar"],
    bengaluru:["Whitefield","Koramangala","Indiranagar","Jayanagar"],
    chennai:["T.Nagar","Adyar","Velachery","Anna Nagar"],
    kolkata:["Salt Lake","Park Street","Howrah","Garia"]
};

let carbonChart;

function loadCity(city){
    if(carbonChart) carbonChart.destroy();
    carbonChart=new Chart(carbonCanvas,{
        type:"bar",
        data:{
            labels: cityLabels[city],
            datasets:[{
                label:"Carbon Emissions (kg CO₂)",
                data: cityCarbonData[city],
                backgroundColor:[
                    'rgba(255,99,132,0.7)',
                    'rgba(54,162,235,0.7)',
                    'rgba(255,206,86,0.7)',
                    'rgba(75,192,192,0.7)'
                ],
                borderColor:[
                    'rgba(255,99,132,1)',
                    'rgba(54,162,235,1)',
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
});