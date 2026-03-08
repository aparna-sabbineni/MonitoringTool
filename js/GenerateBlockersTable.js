function GenerateBlockersTable(setupName,description,id,jqlQuery,basicAuth) {

 	const Http = new XMLHttpRequest();	  
	var url="proxy.php?jql="+jqlQuery+"&basicAuth="+basicAuth+"&urlType=iTrac";    
	Http.open("GET", url,false);
	Http.send();
     
	//divHeader='<div width = "90%">  <div class="card"> <div class="header">    <h4 class="title">'+setupName+' Blockers List</h4> <p class="category">'+description+'</p>    </div>     <div class="content">  <div><div>';
	divFooter='</div></div>  </div></div>  </div>';
	var tbody = '<table class="sortable" border="1" width="90%" align="Center" cellpadding="10">\n <col width="10%"> <col width="30%"> <col width="10%"> <col width="10%"> <col width="10%"> <col width="15%">  <col width="15%"><tr><th> &nbspiTrac Id</th><th> &nbspTitle </th><th> &nbspStatus </th><th> &nbspReporter </th><th>&nbsp Assignee </th><th>&nbsp Labels </th><th> &nbspCreation Date </th></tr>';
	var tfooter = '</table width = "90%" ">';
	 
		response= Http.response;
		 
		obj = JSON.parse(response); 
		index =0; 
		for(i in obj.issues) {
			tbody += '<tr>';
			item =  obj.issues[i];
			//console.log("item.key  "+item.key);
			tbody += '<td>&nbsp <a href="https://itrac.eur.ad.sag/browse/'+item.key+'" target="_blank">'+item.key+'</a></td>';
			tbody += '<td>&nbsp' +item.fields.summary+'</td>';
			tbody += '<td>&nbsp' +item.fields.status.name+'</td>';
			tbody += '<td>&nbsp' +item.fields.reporter.displayName+'</td>';
			if(item.fields.assignee != null) {
				tbody += '<td>&nbsp' +item.fields.assignee.displayName+'</td>';
			} else {
				tbody += '<td>&nbsp' +""+'</td>';
			}

			tbody += '<td>&nbsp' +item.fields.labels+'</td>';
			tbody += '<td>&nbsp' +item.fields.created+'</td></tr>\n';
            index = i+1;
		}
		 
		if(index > 0 ){
			document.getElementById(id).innerHTML = '<div width = "90%">  <div class="card"> <div class="header">    <h4 class="title">'+setupName+' Blockers List</h4> <p class="category">'+description+'</p>    </div>     <div class="content">  <div class="table-full-width"><div>' + tbody + tfooter+divFooter;
			 
		} else {
			document.getElementById(id).innerHTML = '<div width = "90%">  <div class="card"> <div class="header">    <h4 class="title">'+setupName+' Blockers List</h4> <p class="category">'+description+'</p>    </div>     <div class="content">  <div class="table-full-width"><div>'+'<h4>&nbsp&nbsp&nbspThere are no '+id+' present'+divFooter+'</h4>';   
		}			
	
}




