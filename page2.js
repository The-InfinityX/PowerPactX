document.addEventListener("DOMContentLoaded",()=>{

const citySelect=document.getElementById("citySelect");
const electricityCanvas=document.getElementById("electricityChart");
const outageCanvas=document.getElementById("outageChart");

const cityData={
    delhi:[50,60,45,55],
    mumbai:[45,55,50,60],
    bengaluru:[40,50,45,35],
    chennai:[35,45,40,50],
    kolkata:[30,40,35,45]
};

const outageData={
    delhi:[2,3,2,1],
    mumbai:[1,2,2,1],
    bengaluru:[1,1,2,2],
    chennai:[2,1,1,2],
    kolkata:[3,2,2,3]
};

const labels={
    delhi:["Connaught Place","South Extension","Rohini","Dwarka"],
    mumbai:["Andheri","Bandra","Colaba","Dadar"],
    bengaluru:["Whitefield","Koramangala","Indiranagar","Jayanagar"],
    chennai:["T.Nagar","Adyar","Velachery","Anna Nagar"],
    kolkata:["Salt Lake","Park Street","Howrah","Garia"]
};

let electricityChart,outageChart;

function loadCity(city){
    if(electricityChart) electricityChart.destroy();
    if(outageChart) outageChart.destroy();

    electricityChart=new Chart(electricityCanvas,{
        type:"bar",
        data:{labels:labels[city],datasets:[{
            label:"Electricity Usage (kWh)",
            data:cityData[city],
            backgroundColor:["rgba(255,99,132,0.7)","rgba(54,162,235,0.7)","rgba(255,206,86,0.7)","rgba(75,192,192,0.7)"],
            borderColor:["rgba(255,99,132,1)","rgba(54,162,235,1)","rgba(255,206,86,1)","rgba(75,192,192,1)"],
            borderWidth:1
        }]},
        options:{
            responsive:true,
            animation:{duration:1500,easing:'easeOutBounce'},
            plugins:{legend:{display:true,position:'top'}}
        }
    });

    outageChart=new Chart(outageCanvas,{
        type:"line",
        data:{labels:labels[city],datasets:[{
            label:"Daily Outage Hours",
            data:outageData[city],
            borderColor:"red",
            fill:false,
            tension:0.4
        }]},
        options:{
            responsive:true,
            animation:{duration:1500,easing:'easeOutBounce'},
            plugins:{legend:{display:true,position:'top'}}
        }
    });
}

// Initial load
loadCity(citySelect.value);

// Update charts when city changes
citySelect.addEventListener("change",()=>{
    loadCity(citySelect.value);
});

});
