console.log("@@@TEST")

document.getElementById("startDate").value = new Date().toLocaleDateString("en-CA");

// import html2canvas from 'html2canvas'; //https://html2canvas.hertzen.com/getting-started

function PrintDiv(div) {

    const maxPixels = 16_000_000;
    const basePixels = div.scrollWidth * div.scrollHeight;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    let scale = isMobile ? 2 : 3;
    if (basePixels * scale * scale > maxPixels) {
        scale = Math.max(1, Math.sqrt(maxPixels / basePixels));
    }

    html2canvas(div, {
        scale,
        useCORS: true
    }).then(canvas => {
        var myImage = canvas.toDataURL();
        downloadURI(myImage, "schedule.png");
        
        setTimeout(() => {
            saveBtn.disabled = false;
            saveBtn.innerHTML = originalText;
        }, 1000);
    })
    .catch(err => {
        console.error("Export failed:", err);
        saveBtn.disabled = false;
        saveBtn.innerHTML = originalText;
    });

    const originalText = saveBtn.innerHTML;
    saveBtn.disabled = true;
    saveBtn.innerHTML = "Saving...";
    
    
}

function downloadURI(uri, name) {
    var link = document.createElement("a");

    link.download = name;
    link.href = uri;
    document.body.appendChild(link);
    link.click();

    link.remove();
    // console.log("reached this part");
}

// Source - https://stackoverflow.com/a/73640253



const randomizeBtn = document.getElementById("random");
randomizeBtn.addEventListener("click", randomizeNames);
randomizeBtn.addEventListener("click", updateTable);

function randomizeNames() {
    parseData();
    namesArr = shuffle(namesArr);

    let str = "";
    for(let i = 0; i<namesArr.length; i++) {
        str += namesArr[i];
        if(i != namesArr.length-1) str += "\n";
    }
    userInput.value = str;

    var originalText = randomizeBtn.innerHTML;

    randomizeBtn.disabled = true;
    randomizeBtn.innerHTML = "Shuffled <i class='bx bx-check' ></i>";
    
    setTimeout(() => {
        randomizeBtn.disabled = false;
        randomizeBtn.innerHTML = originalText;
    }, 500);
}

function shuffle(array) {       //https://bost.ocks.org/mike/shuffle/
  var m = array.length, t, i;

  // While there remain elements to shuffle…
  while (m) {

    // Pick a remaining element…
    i = Math.floor(Math.random() * m--);

    // And swap it with the current element.
    t = array[m];
    array[m] = array[i];
    array[i] = t;
  }

  return array;
}

var tableHasContent = false;

const userInput = document.getElementById("names");

userInput.addEventListener("input", updateTable);

const options = { year: 'numeric', month: 'short', day: '2-digit'};

var janArr = [];
var febArr = [];
var marArr = [];
var aprArr = [];
var mayArr = [];
var junArr = [];
var julArr = [];
var augArr = [];
var sepArr = [];
var octArr = [];
var novArr = [];
var decArr = [];

var monthArr = [
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
];
function updateMonthArr() {
    monthArr = [
            [],[],[],[],[],[],[],[],[],[],[],[],
    ];
    for(let i = 0; i<daysOfWeekArrFull.length; i++) {
        let index = daysOfWeekArrFull[i].getMonth();
        monthArr[index].push(daysOfWeekArrFull[i]);
    }
}

const maxMonthLen = 5;
function updateTable(event) {
    console.log("@@@table updated");

    //clear tables
    var my_date = startDate.value.split('-')
    var month = parseInt(my_date[1])-1;
    
    let tables = body.querySelectorAll("table");
    tables.forEach((table) => {
        table.remove(); 
    });

        
    if(userInput.value == "" || userInput.value.isEmpty) {
        tableHasContent = false;
        // dataTable.style.display="none";
    }
    else {
        tableHasContent = true;
        // dataTable.style.display="table";
    }

    if(tableHasContent == true) {
        parseData();

        // document.getElementById("dataTableHead").innerHTML = '';    //clear table
        // document.getElementById("dataTableBody").innerHTML = '';    //clear table
        

        //add data to table
        // const tableBody = document.getElementById("dataTableBody");
        // const tableHead = document.getElementById("dataTableHead");
        
        //insert cells
        // let newRow = tableHead.insertRow();


        updateDate(namesArr.length)
        updateMonthArr();
        updateText();
        console.log(monthArr);
        
        var month = parseInt(my_date[1])-1;
        var name;
        var monthName = "January";
        //tables creation logic arghjahdsad                                      //@@@honestly just rework the logic here
        
        if(daysOfWeekArrFull[0].getMonth() != month) {
            numMonths++;
            console.log("@@@INCREMENDTED NUMMONTHS!");
        }

        for(let i = 0, monthIndex = month, monthCtr = 0; monthCtr<numMonths; monthCtr++, monthIndex = (monthIndex+1)%12) {        //create table for each month in monthArr

            // if(i >= monthArr[monthIndex].length) {
            //     monthIndex = (monthIndex+1)%12;
            // }

            
            
            let tbl  = document.createElement('table');

            let th = tbl.insertRow();
            switch(monthIndex) {
                case 0: monthName = "January";
                break;
                case 1: monthName = "February";
                break;
                case 2: monthName = "March";
                break;
                case 3: monthName = "April";
                break;
                case 4: monthName = "May";
                break;
                case 5: monthName = "June";
                break;
                case 6: monthName = "July";
                break;
                case 7: monthName = "August";
                break;
                case 8: monthName = "September";
                break;
                case 9: monthName = "October";
                break;
                case 10: monthName = "November";
                break;
                case 11: monthName = "December";
                break;
            }
            let td2 = th.insertCell();
            td2.outerHTML= `<th scope="col" colspan=2>${monthName}</th>`;

            for(let i2 = 0; i2 < maxMonthLen; i2++){        //create a month table
                let tr = tbl.insertRow();

                let td = tr.insertCell();
                if(typeof monthArr[monthIndex][i2] !== 'undefined'){
                    // td.appendChild(document.createTextNode(`${monthArr[monthIndex][i2].toLocaleDateString("en-US", options)}` ));
                    // td.outerHTML = `<th scope="row">${monthArr[monthIndex][i2].toLocaleDateString("en-US", options).slice(4)}</th>`;
                    td.outerHTML = `<th scope="row">${monthArr[monthIndex][i2].toLocaleDateString("en-US", options).charAt(4) + monthArr[monthIndex][i2].toLocaleDateString("en-US", options).charAt(5)}</th>`;
                }
                else 
                td.outerHTML = "<th scope='row'>&nbsp</th>";

                td = tr.insertCell();
                name = namesArr[i];
                if( typeof daysOfWeekArr[i] != 'undefined' && 
                    typeof monthArr[monthIndex][i2] != 'undefined' && 
                    daysOfWeekArr[i].getDate()==monthArr[monthIndex][i2].getDate() &&
                    daysOfWeekArr[i].getMonth()==monthArr[monthIndex][i2].getMonth()
                ) {
                    td.appendChild(document.createTextNode(`${name}`));
                    i++;
                }
                else
                td.outerHTML = "<td>&nbsp</td>";
                
            }
            body.appendChild(tbl);


        }

        updateTableColor();
    }
}

var namesArr = [];
var namesArrTemp = [];
var numMonths = 1;

function parseData() {

    namesArrTemp = userInput.value.split("\n");
    namesArr = [];
    for(let i = 0; i<namesArrTemp.length; i++) {
        if(namesArrTemp[i].trim()) {
            namesArr.push(namesArrTemp[i]);
        }
    }
    console.log(JSON.stringify(namesArr));
}

//date stuff

console.log(startDate.value); //@@@

startDate.addEventListener("click", updateTable);
startDate.addEventListener("input", updateTable);
dayWeekInput.addEventListener("click", updateTable);
dayWeekInput.addEventListener("input", updateTable);
dayWeekInput.addEventListener("input", updateTypeSched);
startDate.addEventListener("click", updateText);
startDate.addEventListener("input", updateText);
dayWeekInput.addEventListener("click", updateText);
dayWeekInput.addEventListener("input", updateText);
typeOfSched.addEventListener("input", updateText);

var daysOfWeekArr = [];
var daysOfWeekArrFull = [];
function updateDate(length) { 
    console.log("@@@aaa");
    daysOfWeekArr = [];                         //reset array
    daysOfWeekArrFull = [];
    var my_date = startDate.value.split('-')
    var year = parseInt(my_date[0]);
    var month = parseInt(my_date[1])-1;
    var day   = parseInt(my_date[2]);

    var dayOfWeek = 0;
    console.log("day of the week chosen: " + dayWeekInput.value); //@@@
    switch(dayWeekInput.value) {
        case "sunday": dayOfWeek = 0;
        break;
        case "monday": dayOfWeek = 1;
        break;
        case "tuesday": dayOfWeek = 2;
        break;
        case "wednesday": dayOfWeek = 3;
        break;
        case "thursday": dayOfWeek = 4;
        break;
        case "friday": dayOfWeek = 5;
        break;
        case "saturday": dayOfWeek = 6;
        break;
    }

    

    console.log(new Date(year, month, day).getDate());

    let daysInMonth;
    console.log("length of nameArr is: "  + length);
    for(let j = 0; j<length; ) {
        daysInMonth = new Date(year, month + 1, 0).getDate();

        for (let i = new Date(year, month, day).getDate(); i <= daysInMonth; i++) 
        {
            var date = new Date(year, month, i);

            if (date.getDay() == dayOfWeek)
            {
                daysOfWeekArr.push(date);
                j++;        //if pushed day in arr

                console.log("j: " + j);
                console.log("length-1: " + (length-1));
                if(j>=length) break;
            }
        }
        month++;
        day = 1;
    }
    
    numMonths = 1;
    let currMonth = daysOfWeekArr[0].getMonth();
    for(let i = 1; i<daysOfWeekArr.length; i++) {
        if(currMonth != daysOfWeekArr[i].getMonth()) {
            currMonth = daysOfWeekArr[i].getMonth();
            numMonths++;
        }
    }
    console.log("num of months: "+ numMonths);

    // let startMonth = daysOfWeekArr[j].getMonth();
    // let endMonth = daysOfWeekArr[daysOfWeekArr.length - 1].getMonth();
    month = daysOfWeekArr[0].getMonth(); //value \in [0, 11] 
    year = daysOfWeekArr[0].getFullYear();
    for(let j = 0; j < numMonths; month++, j++ ) {
        
        daysInMonth = new Date(year, month + 1, 0).getDate();

        for(let i = 1; i <= daysInMonth; i++) {     //finds daysOfWeek of month
            var date = new Date(year, month, i);

            if(date.getDay() == dayOfWeek) {
                daysOfWeekArrFull.push(date);
            }
        }
    }

    console.log("daysOfWeekArrFull: ");
    console.log(daysOfWeekArrFull);
    console.log(daysOfWeekArr);
    console.log("@@@hello: " + daysOfWeekArr[0].toLocaleDateString());
}

const body = document.getElementById("print");
function tableCreate(row, monthIndex, j, index){
    let tables = body.querySelectorAll("table");
    tables.forEach((table) => {
        table.outerHTML = ''; //clear tables
    });
    
    let tbl  = document.createElement('table');

    for(let i = 0; i < row; i++){
        let tr = tbl.insertRow();

        let td = tr.insertCell();
        td.appendChild(document.createTextNode(`${monthArr[monthIndex][j].toLocaleDateString("en-US", options)}` ));

        td = tr.insertCell();
        td.appendChild(document.createTextNode(`${namesArr[index]}` ));
    }
    body.appendChild(tbl);
}

function updateText() {
    var dayOfWeek = dayWeekInput.value;

    schedTitle.innerHTML = dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1) + " Schedule";
    if(daysOfWeekArr.length != 0) {
        if(typeOfSched.value) {
            schedDesc.innerHTML = daysOfWeekArr[0].toLocaleDateString("en-US", options) + " -> " + daysOfWeekArr[daysOfWeekArr.length-1].toLocaleDateString("en-US", options) + "<br />" + "Every " + dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1);
            schedTitle.innerHTML = typeOfSched.value + " Schedule";
        }
        else
            schedDesc.innerHTML = daysOfWeekArr[0].toLocaleDateString("en-US", options) + " -> " + daysOfWeekArr[daysOfWeekArr.length-1].toLocaleDateString("en-US", options);
    }

    

    updateTableColor();
    
}

function clearTable() {
    userInput.value = '';
}

function copyText() {
    // copy text into clipboard
    const originalText = copyBtn.innerHTML;
    try {
        navigator.clipboard.writeText
        ("Bless\nCaleb\nZhev\nCamille\nKim Cyrille\nJimmy\nMark\nAivan\nCedrick\nPaolo\nShantal\nJamaica\nNona\nVinmark\nJoy\nNhoriel\nJasmine\nSamantha\nMaria\nKimberly\nMarlyn\nRene\nMark Rhod\nJeremia\nGwen\nSharika");
        copyBtn.disabled = true;
        copyBtn.innerHTML = "Copied!";
        
        setTimeout(() => {
            copyBtn.disabled = false;
            copyBtn.innerHTML = originalText;
        }, 1000);
        
    } catch(err) {
        console.error("Failed to copy: ", err);
    }
    

    
}

function updateTypeSched() {
    var dayOfWeek = dayWeekInput.value;
    switch(dayOfWeek) {
        case "sunday": typeOfSched.value = "Dwelling";
        break
        case "tuesday": typeOfSched.value = "Intercession";
        break
        case "wednesday": typeOfSched.value = "Online Bible Sharing";
        break
        case "thursday": typeOfSched.value = "Midweek Service";
        break
        case "friday": typeOfSched.value = "Youth Bible Study";
        break
        case "saturday": typeOfSched.value = "Dawn Watch";
        break
    }
}
function updateTableColor() {
    var dayOfWeek = dayWeekInput.value;
    var colHeaders = document.querySelectorAll('th[scope="col"]')

    switch(dayOfWeek) {
        case "sunday": colHeaders.forEach((th) => {
                            th.style.backgroundColor = "#030164";
                        });
        break
        case "monday": colHeaders.forEach((th) => {
                            th.style.backgroundColor = "#640d01";
                        });
        break
        case "tuesday": colHeaders.forEach((th) => {
                            th.style.backgroundColor = "#6d0177";
                        });
        break
        case "wednesday": colHeaders.forEach((th) => {
                            th.style.backgroundColor = "#8b8904";
                        });
        break
        case "thursday": colHeaders.forEach((th) => {
                            th.style.backgroundColor = "#0b7990";
                        });
        break
        case "friday": colHeaders.forEach((th) => {
                            th.style.backgroundColor = "#347b0e";
                        });
        break
        case "saturday": colHeaders.forEach((th) => {
                            th.style.backgroundColor = "#7e0841";
                        });
        break
    }
}