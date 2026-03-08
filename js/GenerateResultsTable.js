var passcount =10;
var failcount =0;
var skippedcount =0;
function CallWebAPI(hostname,jobName) {
	var request = new XMLHttpRequest();
	var urlString="http://"+hostname+":8080/job/"+jobName+"/lastBuild/consoleText";
	//console.log(urlString.replace(" ","%20"));
	var url="proxy.php?urlType=JenkinsWithAuth&url="+urlString.replace(" ","%20")+'&basicAuth='+BVTConfigurations.BasicAuth;
    request.open("GET", url, false); 	
	//request.open("GET", "http://"+hostname+":8080/job/"+jobName+"/lastBuild/consoleText", false);     
	request.send();
	return request.responseText;
}

function GenerateTable() {
	theader='<div width = "90%">  <div class="card "> <div class="header">    <h4 class="title">Daily BVT Results</h4> <p class="category">Run Time/Latest Results</p>    </div>     <div class="content">  <div class="table-full-width"><div><table class="sortable" border="1" width="90%" align="Center" cellpadding="10">\n';
	var tfooter = '</table width = "90%" ></div></div>  </div></div>  </div>';
	var tbody = '<tr><th> &nbspSetup Name</th><th> &nbsp Last Execution Start Time  </th><th> &nbspTotal Tests # </th><th> &nbspPassed tests #</th><th>&nbsp Failed Tests #</th><th> &nbspSkipped Tests #</th><th> &nbsp Execution Status #</th></tr>'
			detailedTheader='<div width = "90%">  <div class="card "> <div class="header">    <h4 class="title">Detailed BVT Results</h4> <p class="category">Test Suite Level Results</p>    </div>     <div class="content">  <div class="table-full-width"><div> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<input type="text" id="myInput" onkeyup="myFunction()" placeholder="Filter By Setup Name" title="Type in a name"> <br> <table class="sortable" id="myTable" border="1" width="90%" align="Center" cellpadding="10">\n';
	var detailedTbody = '<tr><th> &nbspSetup Name</th><th> &nbsp Test Suite </th><th> &nbspTotal Tests # </th><th> &nbspPassed tests #</th><th>&nbsp Failed Tests #</th><th> &nbspSkipped Tests #</th></tr>'
			var Total = 0
			var TotalPass = 0
			var TotalFail =0
			var TotalSkipped = 0
			count=0
             
			for( setupName in BVTConfigurations.JobNames) {

				tbody += '<tr> <td>&nbsp'+ setupName+ '</td>';

				var setupTotal = 0
						var setupPass = 0
						var setupFail =0
						var setupSkipped = 0
						var setupExecutionTime = null;
				var setupExecutionStatus = "";
				//console.log(BVTConfigurations.JobNames[setupName].Jobs.length+'   '+setupName);
				for (k=0; k<BVTConfigurations.JobNames[setupName].Jobs.length; k++){
                    hostname=BVTConfigurations.JobNames[setupName].HostName;
					jobName=BVTConfigurations.JobNames[setupName].Jobs[k];
					var response= CallWebAPI(hostname,jobName);
                     

					// Execution Time
					var ExecutionTime=response.match( new RegExp(`\\bSTARTING EXECUTION OF TEST SUITE.*?_(.*).log\\b`, 'gim') );
					
					//console.log("ExecutionTime "+ExecutionTime);
					if(ExecutionTime != null) {
						timelist=ExecutionTime[0].split("_");
						timeListLength=timelist.length;					 
						jobExecutionTime = new Date(timelist[timeListLength-6] + " "+timelist[timeListLength-5] + " "+timelist[timeListLength-4] );
						if(setupExecutionTime == null) {
							setupExecutionTime = new Date(timelist[timeListLength-6] + " "+timelist[timeListLength-5] + " "+timelist[timeListLength-4] + " "+timelist[timeListLength-3]+":"+timelist[timeListLength-2]);
							setupTime=jobExecutionTime;
						}
						//console.log(jobExecutionTime +" >= "+ setupExecutionTime);
					} else if(setupExecutionTime == null){
						jobExecutionTime = null;
					    setupTime = null;
					}

					// Execute Jobs data fetch 
					if(jobExecutionTime >= setupTime) { 

						//Execution Status
						var ExecutionStatus=response.match( new RegExp(`\\bFinished:(.*)\\b`, 'gim') );
						if(ExecutionStatus != null ){
							setupExecutionStatus = 'Completed';
						} else {
							setupExecutionStatus = 'In Progress';
						}
						if((setupTime == null && jobExecutionTime == null) && setupExecutionTime == null) {
							setupExecutionStatus = "Not Started";
						}
						//console.log("setupTime "+setupTime + '     '+setupExecutionStatus+' jobExecutionTime: '+jobExecutionTime);
						// Extract List of Thread Names
						var threadsRegex = /Completed Execution of test case: (.*)/g;
						var threadNames=response.match( threadsRegex );
						let unique = [...new Set(threadNames)];	
						var pCount =0;
						var fCount =0;
 
						for(i in unique) {	   
							count++;
 
                           completedTC = unique[i].replace('(', '\\(');
                           completedTC = completedTC.replace(')', '\\)');
                           completedTC = completedTC.replace('[', '\\[');
                           completedTC = completedTC.replace(']', '\\]');

 						    //Total Tests 		
							var TotalTestsExecuted=response.match( new RegExp(`\\b${completedTC}[\\r\\n]+?[\\s\\S]*?TOTAL_TESTS = (.*)\\b`, 'gim') );
							
							var maxTotalPassed=TotalTestsExecuted[TotalTestsExecuted.length-1].split("= ");
							var minTotalPassed=TotalTestsExecuted[0].split("= ");
							TotalCount=maxTotalPassed[maxTotalPassed.length-1] -minTotalPassed[minTotalPassed.length-1]+1;


							// Passed Tests 		
							var PassTestsExecuted=response.match( new RegExp(`\\b${completedTC}[\\r\\n]+?[\\s\\S]*?TESTS_PASSED = (.*)\\b`, 'gim') );
							var maxPassCount=PassTestsExecuted[PassTestsExecuted.length-1].split("= ");
							var minPassCount=PassTestsExecuted[0].split("= ");
							if(pCount == (maxPassCount[maxPassCount.length-1])){
								PassCount=maxPassCount[maxPassCount.length-1] -minPassCount[minPassCount.length-1];
							} else {
								PassCount=maxPassCount[maxPassCount.length-1] -minPassCount[minPassCount.length-1]+1;
							}
							pCount=maxPassCount[maxPassCount.length-1];
							 
							// Skipped Tests 		
							var SkippedTestsExecuted=response.match( new RegExp(`\\b${completedTC}[\\r\\n]+?[\\s\\S]*?TESTS_SKIPPED = (.*)\\b`, 'gim') );
							var maxSkippedCount=SkippedTestsExecuted[SkippedTestsExecuted.length-1].split("= ");
							var minSkippedCount=SkippedTestsExecuted[0].split("= ");
							SkippedCount=maxSkippedCount[maxSkippedCount.length-1] -minSkippedCount[minSkippedCount.length-1];

							FailCount=TotalCount -(PassCount+SkippedCount);

							setupTotal=setupTotal+TotalCount;
							setupPass=setupPass+PassCount;
							setupFail=setupFail+FailCount;
							setupSkipped=setupSkipped+SkippedCount;
							 
							detailedTbody += '<tr> <td>&nbsp'+ setupName+ '</td>';
							 
							detailedTbody += '<td>&nbsp' +'<a href="http://'+hostname+":8080/job/"+jobName+'" target="_blank">'+(completedTC.toString()).replace("Completed Execution of test case: ", "")+'</a></td>';
							detailedTbody += '<td>&nbsp' +TotalCount+'</td>';
							 
							detailedTbody += '<td bgcolor="#d6f5d6">&nbsp' +PassCount+'</td>';				 
							detailedTbody += '<td bgcolor="#ffd6cc">&nbsp' +FailCount+'</td>';
							detailedTbody += '<td bgcolor="#ffffcc"> &nbsp' +SkippedCount+'</td></tr>\n';

						}
					}
				}
				if(setupExecutionTime != null) {
					tbody += '<td>&nbsp' +(setupExecutionTime.toString()).replace(':00 GMT+0530 (India Standard Time)', '')+'</td>';
				} else {
					tbody += '<td>&nbsp</td>';
				}
				tbody += '<td>&nbsp' +setupTotal+'</td>';
				tbody += '<td bgcolor="#d6f5d6">&nbsp' +setupPass+'</td>';				 
				tbody += '<td bgcolor="#ffd6cc">&nbsp' +setupFail+'</td>';
				tbody += '<td bgcolor="#ffffcc">&nbsp' +setupSkipped+'</td>';
				tbody += '<td>&nbsp' +setupExecutionStatus+'</td></tr>\n';
				//console.log(' setupExecutionStatus'+setupExecutionStatus);

				Total=Total+setupTotal;
				TotalPass=TotalPass+setupPass;
				TotalFail=TotalFail+setupFail;
				TotalSkipped=TotalSkipped+setupSkipped;

			}
 
	tbody += '<tr><td><strong>&nbspTotal</strong> </td>';
	tbody += '<td>&nbsp<strong>' +""+'</strong></td>';
	tbody += '<td>&nbsp<strong>' +Total+'</strong></td>';
	tbody += '<td bgcolor="#d6f5d6">&nbsp<strong>' +TotalPass+'</strong></td>';
	tbody += '<td bgcolor="#ffd6cc">&nbsp<strong>' +TotalFail+'</strong></td>';
	tbody += '<td bgcolor="#ffffcc">&nbsp<strong>' +TotalSkipped+'</strong></td></tr>\n';
	document.getElementById('currentBVTStatus').innerHTML = theader + tbody + tfooter;
    document.getElementById('DetailedBVTStatus').innerHTML = detailedTheader + detailedTbody + tfooter;
	 
	
}

function GenerateBVTCounts() {
	theader='<div width = "90%">  <div class="card "> <div class="header">    <h4 class="title">Daily BVT Results</h4> <p class="category">Run Time/Latest Results</p>    </div>     <div class="content">  <div class="table-full-width"><div><table class="sortable" border="1" width="90%" align="Center" cellpadding="10">\n';
	var tfooter = '</table width = "90%" ></div></div>  </div></div>  </div>';
	var tbody = '<tr><th> &nbspSetup Name</th><th> &nbsp Last Execution Start Time  </th><th> &nbspTotal Tests # </th><th> &nbspPassed tests #</th><th>&nbsp Failed Tests #</th><th> &nbspSkipped Tests #</th><th> &nbsp Execution Status #</th></tr>'
			detailedTheader='<div width = "90%">  <div class="card "> <div class="header">    <h4 class="title">Detailed BVT Results</h4> <p class="category">Test Suite Level Results</p>    </div>     <div class="content">  <div class="table-full-width"><div> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<input type="text" id="myInput" onkeyup="myFunction()" placeholder="Filter By Setup Name" title="Type in a name"> <br> <table class="sortable" id="myTable" border="1" width="90%" align="Center" cellpadding="10">\n';
	var detailedTbody = '<tr><th> &nbspSetup Name</th><th> &nbsp Test Suite </th><th> &nbspTotal Tests # </th><th> &nbspPassed tests #</th><th>&nbsp Failed Tests #</th><th> &nbspSkipped Tests #</th></tr>'
			var Total = 0
			var TotalPass = 0
			var TotalFail =0
			var TotalSkipped = 0
			count=0

			for( setupName in BVTConfigurations.JobNames) {

				tbody += '<tr> <td>&nbsp'+ setupName+ '</td>';

				var setupTotal = 0
						var setupPass = 0
						var setupFail =0
						var setupSkipped = 0
						var setupExecutionTime = null;
				var setupExecutionStatus = "";
				//console.log(BVTConfigurations.JobNames[setupName].Jobs.length+'   '+setupName);
				for (k=0; k<BVTConfigurations.JobNames[setupName].Jobs.length; k++){

					var response= CallWebAPI(BVTConfigurations.JobNames[setupName].HostName, BVTConfigurations.JobNames[setupName].Jobs[k]);


					// Execution Time
					var ExecutionTime=response.match( new RegExp(`\\bSTARTING EXECUTION OF TEST SUITE.*?_(.*).log\\b`, 'gim') );
					
					//console.log("ExecutionTime "+ExecutionTime);
					if(ExecutionTime != null) {
						timelist=ExecutionTime[0].split("_");
						timeListLength=timelist.length;					 
						jobExecutionTime = new Date(timelist[timeListLength-6] + " "+timelist[timeListLength-5] + " "+timelist[timeListLength-4] );
						if(setupExecutionTime == null) {
							setupExecutionTime = new Date(timelist[timeListLength-6] + " "+timelist[timeListLength-5] + " "+timelist[timeListLength-4] + " "+timelist[timeListLength-3]+":"+timelist[timeListLength-2]);
							setupTime=jobExecutionTime;
						}
						//console.log(jobExecutionTime +" >= "+ setupExecutionTime);
					} else if(setupExecutionTime == null){
						jobExecutionTime = null;
					    setupTime = null;
					}

					// Execute Jobs data fetch 
					if(jobExecutionTime >= setupTime) { 

						//Execution Status
						var ExecutionStatus=response.match( new RegExp(`\\bFinished:(.*)\\b`, 'gim') );
						if(ExecutionStatus != null ){
							setupExecutionStatus = 'Completed';
						} else {
							setupExecutionStatus = 'In Progress';
						}
						if((setupTime == null && jobExecutionTime == null) && setupExecutionTime == null) {
							setupExecutionStatus = "Not Started";
						}
						//console.log("setupTime "+setupTime + '     '+setupExecutionStatus+' jobExecutionTime: '+jobExecutionTime);
						// Extract List of Thread Names
						var threadsRegex = /Completed Execution of test case: (.*)/g;
						var threadNames=response.match( threadsRegex );
						let unique = [...new Set(threadNames)];	
						var pCount =0;
						var fCount =0;



						for(i in unique) {	   
							count++;
							completedTC = unique[i].replace('(', '\\(');
                            completedTC = completedTC.replace(')', '\\)');
                            completedTC = completedTC.replace('[', '\\[');
                            completedTC = completedTC.replace(']', '\\]');

							 //Total Tests 		
							var TotalTestsExecuted=response.match( new RegExp(`\\b${completedTC}[\\r\\n]+?[\\s\\S]*?TOTAL_TESTS = (.*)\\b`, 'gim') );
							
							var maxTotalPassed=TotalTestsExecuted[TotalTestsExecuted.length-1].split("= ");
							var minTotalPassed=TotalTestsExecuted[0].split("= ");
							TotalCount=maxTotalPassed[maxTotalPassed.length-1] -minTotalPassed[minTotalPassed.length-1]+1;


							// Passed Tests 		
							var PassTestsExecuted=response.match( new RegExp(`\\b${completedTC}[\\r\\n]+?[\\s\\S]*?TESTS_PASSED = (.*)\\b`, 'gim') );
							var maxPassCount=PassTestsExecuted[PassTestsExecuted.length-1].split("= ");
							var minPassCount=PassTestsExecuted[0].split("= ");
							if(pCount == (maxPassCount[maxPassCount.length-1])){
								PassCount=maxPassCount[maxPassCount.length-1] -minPassCount[minPassCount.length-1];
							} else {
								PassCount=maxPassCount[maxPassCount.length-1] -minPassCount[minPassCount.length-1]+1;
							}
							pCount=maxPassCount[maxPassCount.length-1];
							 
							// Skipped Tests 		
							var SkippedTestsExecuted=response.match( new RegExp(`\\b${completedTC}[\\r\\n]+?[\\s\\S]*?TESTS_SKIPPED = (.*)\\b`, 'gim') );
							var maxSkippedCount=SkippedTestsExecuted[SkippedTestsExecuted.length-1].split("= ");
							var minSkippedCount=SkippedTestsExecuted[0].split("= ");
							SkippedCount=maxSkippedCount[maxSkippedCount.length-1] -minSkippedCount[minSkippedCount.length-1];

							FailCount=TotalCount -(PassCount+SkippedCount);

							setupTotal=setupTotal+TotalCount;
							setupPass=setupPass+PassCount;
							setupFail=setupFail+FailCount;
							setupSkipped=setupSkipped+SkippedCount;
							//nsole.log("  "+unique[i]+"    "+setupFail + "  "+maxFailCount[maxFailCount.length-1]+ "  "+minFailCount[minFailCount.length-1]+"  "+fCount);
							detailedTbody += '<tr> <td>&nbsp'+ setupName+ '</td>';
							detailedTbody += '<td>&nbsp' +(unique[i].toString()).replace("Completed Execution of test case: ", "")+'</td>';
							detailedTbody += '<td>&nbsp' +TotalCount+'</td>';
							//console.log(unique[i] +"count  "+count+" setupTotal  "+setupTotal+"  TotalCount  "+TotalCount);
							detailedTbody += '<td bgcolor="#d6f5d6">&nbsp' +PassCount+'</td>';				 
							detailedTbody += '<td bgcolor="#ffd6cc">&nbsp' +FailCount+'</td>';
							detailedTbody += '<td bgcolor="#ffffcc"> &nbsp' +SkippedCount+'</td></tr>\n';

						}
					}
				}
				if(setupExecutionTime != null) {
					tbody += '<td>&nbsp' +(setupExecutionTime.toString()).replace(':00 GMT+0530 (India Standard Time)', '')+'</td>';
				} else {
					tbody += '<td>&nbsp</td>';
				}
				tbody += '<td>&nbsp' +setupTotal+'</td>';
				tbody += '<td bgcolor="#d6f5d6">&nbsp' +setupPass+'</td>';				 
				tbody += '<td bgcolor="#ffd6cc">&nbsp' +setupFail+'</td>';
				tbody += '<td bgcolor="#ffffcc">&nbsp' +setupSkipped+'</td>';
				tbody += '<td>&nbsp' +setupExecutionStatus+'</td></tr>\n';
				//console.log(' setupExecutionStatus'+setupExecutionStatus);

				Total=Total+setupTotal;
				TotalPass=TotalPass+setupPass;
				TotalFail=TotalFail+setupFail;
				TotalSkipped=TotalSkipped+setupSkipped;

			}
	//console.log("Total  "+Total);
	tbody += '<tr><td>&nbsp<strong>Total </td>';
	tbody += '<td>&nbsp' +""+'</td>';
	tbody += '<td>&nbsp<strong>' +Total+'</strong></td>';
	tbody += '<td bgcolor="#d6f5d6">&nbsp<strong>' +TotalPass+'</strong></td>';
	tbody += '<td bgcolor="#ffd6cc">&nbsp<strong>' +TotalFail+'</strong></td>';
	tbody += '<td bgcolor="#ffffcc">&nbsp<strong>' +TotalSkipped+'</strong></td></tr>\n';
	document.getElementById('currentBVTStatus').innerHTML = theader + tbody + tfooter;
    
	 
	passcount = Number(TotalPass);
	failcount = Number(TotalFail);
	skippedcount = Number(TotalSkipped);

    //console.log(passcount+"   "+failcount+"     "+skippedcount);
    var counts = [passcount,failcount,skippedcount];
	//document.getElementById('DetailedBVTStatus').innerHTML = detailedTheader + detailedTbody + tfooter;
	 
return counts;	
}

function myFunction() {
	var input, filter, table, tr, td, i, txtValue;
	input = document.getElementById("myInput");
	filter = input.value.toUpperCase();
	table = document.getElementById("myTable");
	tr = table.getElementsByTagName("tr");
	for (i = 0; i < tr.length; i++) {
		td = tr[i].getElementsByTagName("td")[0];
		if (td) {
			txtValue = td.textContent || td.innerText;
			if (txtValue.toUpperCase().indexOf(filter) > -1) {
				tr[i].style.display = "";
			} else {
				tr[i].style.display = "none";
			}
		}       
	}
}
function drawchart() {
	 google.charts.load('current', {'packages':['corechart']});
      google.charts.setOnLoadCallback(drawChart);

      function drawChart() {
		  counts = GenerateBVTCounts();
          count1=counts[0];
		  count2=counts[1];
		  count3=counts[2];		  
        var data = google.visualization.arrayToDataTable([
          ['Status', 'Percentage'],
          ['Pass',     count1],
          ['Fail',      count2],
          ['Skipped',  count3]
          
        ]);

  var options = {'title':'Daily Execution Status', 'width':450, 'height':350};
  var options = {
  width: 550,
  height: 420,
  title: 'BVT Execution Status',
  colors: ['#5bd75b', '#ff704d', '#ffff00'],
  is3D: true
  };

        var chart = new google.visualization.PieChart(document.getElementById('piechart'));

        chart.draw(data, options);
      }  
	  
}

 

 
