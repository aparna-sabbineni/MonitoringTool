function GeneratePVReportsTable(databaseName,sqlQuery,elementId) {

 	const Http = new XMLHttpRequest();	
     
	var url='PVReportGegeneration.php?sqlQuery='+sqlQuery+'&databaseName='+databaseName;    
	Http.open("GET", url,false);
	Http.send();
     response= Http.response;
	 
	document.getElementById(elementId).innerHTML = response;
}




