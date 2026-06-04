let sprayChart;
let costChart;

function calculate(){

const acres =
Number(document.getElementById('acres').value || 0);

const cycles =
Number(document.getElementById('cycles').value || 1);

const plants = acres * 8000;

const solution =
(plants * 20 * cycles) / 1000;

const time =
(plants / 500) * cycles;

const chemicalCost =
acres * 2000 * cycles;

const organicCost =
acres * 1200 * cycles;

const savings =
chemicalCost - organicCost;

document.getElementById('results').innerHTML =
`
<h3>Results</h3>
Plants Covered: ${plants}<br>
Organic Solution Needed: ${solution.toFixed(1)} Litres<br>
Estimated Spray Time: ${time.toFixed(1)} Hours<br>
Estimated Savings: ₹${savings}
`;

if(sprayChart){
sprayChart.destroy();
}

sprayChart = new Chart(
document.getElementById('sprayChart'),
{
type:'bar',
data:{
labels:[
'Plants',
'Solution(L)',
'Time(Hrs)'
],
datasets:[{
label:'Farm Metrics',
data:[
plants,
solution,
time
]
}]
}
}
);

if(costChart){
costChart.destroy();
}

costChart = new Chart(
document.getElementById('costChart'),
{
type:'pie',
data:{
labels:[
'Chemical Cost',
'Organic Cost'
],
datasets:[{
data:[
chemicalCost,
organicCost
]
}]
}
}
);

}
