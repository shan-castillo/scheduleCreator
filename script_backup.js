console.log("@@@TEST")

document.getElementById("startDate").value = new Date().toLocaleDateString("en-CA");

// import html2canvas from 'html2canvas'; //https://html2canvas.hertzen.com/getting-started

function PrintDiv(div) {
    html2canvas(div, {
        scale: 3
    }).then(canvas => {
        var myImage = canvas.toDataURL();
        downloadURI(myImage, "test.png");
    });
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

const options = { year: 'numeric', month: 'long', day: '2-digit'};

function updateTable(event) {
    console.log("@@@table updated");
    if(userInput.value == "" || userInput.value.isEmpty) {
        tableHasContent = false;
        dataTable.style.display="none";
    }
    else {
        tableHasContent = true;
        dataTable.style.display="table";
    }

    if(tableHasContent == true) {
        parseData();

        document.getElementById("dataTableHead").innerHTML = '';    //clear table
        document.getElementById("dataTableBody").innerHTML = '';    //clear table

        //add data to table
        const tableBody = document.getElementById("dataTableBody");
        const tableHead = document.getElementById("dataTableHead");
        
        //insert cells
        let newRow = tableHead.insertRow();

        // newRow.insertCell(0).innerHTML = null;
        // for(let i = 0; i<namesArr.length; i++) {
        //     newRow.insertCell(i+1).innerHTML = ""+(i+1);
        //     newRow.cells[i+1].outerHTML = "<th>"+(i)+"</th>";
        // }

        updateDate(namesArr.length)
        for(let i = 0; i<namesArr.length; i++) {
            
            newRow = tableBody.insertRow();
            newRow.insertCell(0).innerHTML = daysOfWeekArr[i].toLocaleDateString("en-US", options);
            newRow.cells[0].outerHTML = "<th scope='row'>"+daysOfWeekArr[i].toLocaleDateString('en-US', options)+"</th>";
            newRow.insertCell(1).innerHTML = namesArr[i];
        }

        // let newRow2 = tableBody.insertRow();
        
        // newRow2.insertCell(0).innerHTML = "Delivery";
        // newRow2.cells[0].outerHTML = "<th>Delivery</th>";
        // for(let i = 0; i<deliveryArr.length; i++) {
        //     newRow2.insertCell(i+1).innerHTML = deliveryArr[i];
        // }

        // let newRow3 = tableBody.insertRow();
        
        // newRow3.insertCell(0).innerHTML = "Pickup";
        // newRow3.cells[0].outerHTML = "<th>Pickup</th>";
        // for(let i = 0; i<deliveryArr.length; i++) {
        //     newRow3.insertCell(i+1).innerHTML = pickupArr[i];
        // }

        // let newRow4 = tableBody.insertRow();
        
        // newRow4.insertCell(0).innerHTML = "Balance";
        // newRow4.cells[0].outerHTML = "<th>Balance</th>";
        // for(let i = 0; i<deliveryArr.length; i++) {
        //     newRow4.insertCell(i+1).innerHTML = balanceArr[i];
        // }

        
    }
}

var namesArr = [];

function parseData() {

    namesArr = userInput.value.split("\n");
    console.log(JSON.stringify(namesArr));

}

//date stuff

console.log(startDate.value); //@@@

startDate.addEventListener("click", updateTable);
startDate.addEventListener("input", updateTable);
dayWeekInput.addEventListener("click", updateTable);
dayWeekInput.addEventListener("input", updateTable);

var daysOfWeekArr = [];
function updateDate(length) { 
    console.log("@@@aaa");
    daysOfWeekArr = [];                         //reset array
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
        daysInMonth = new Date(year, month, 0).getDate();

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

    console.log(daysOfWeekArr);
    console.log("@@@hello: " + daysOfWeekArr[0].toLocaleDateString());
}

