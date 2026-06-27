// Crime Categories

const crimeChart = new Chart(document.getElementById('crimeChart'),{

type:'bar',

data:{

labels:['Theft','Assault','Harassment','Fraud','Others'],

datasets:[{

label:'Cases',

data:[18,9,13,6,4]

}]

}

});


// Report Status

const statusChart = new Chart(document.getElementById('statusChart'),{

type:'doughnut',

data:{

labels:['Resolved','Pending','Review'],

datasets:[{

data:[20,8,5]

}]

}

});