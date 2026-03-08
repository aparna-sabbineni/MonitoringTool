function GenerateXPCTable(id,description,jqlQuery,basicAuth) {

 	const Http = new XMLHttpRequest();
	var url="proxy.php?jql="+jqlQuery+"&basicAuth="+basicAuth+"&urlType=iTrac"; 
	Http.open("GET", url,false);
	
	Http.send();

	//divHeader='<div width = "90%">  <div class="card"> <div class="header">    <h4 class="title">XPC List</h4> <p class="category">'+description+'</p>    </div>     <div class="content">  <div class="table-full-width"><div>';
	divFooter='</div></div>  </div></div>  </div>';
	var tbody = '<table class="sortable" border="1" width="90%" align="Center" cellpadding="10">\n<tr><th> &nbspKey</th><th> &nbspSummary </th><th> &nbspStatus </th><th> &nbspFix Versions </th><th>&nbsp Components </th><th> &nbspCreation Date </th><th>&nbsp Due Date</th></tr>'
	var tfooter = '</table width = "90%" ">';

	
		response= Http.response;
		 
		obj = JSON.parse(response); 
		index =0; 
		for(i in obj.issues) {
			tbody += '<tr>';
			item =  obj.issues[i];
			//console.log("item.key  "+item.key);
			tbody += '<td>&nbsp <a href="https://itrac.eur.ad.sag/browse/'+item.key+'"  target="_blank">'+item.key+'</a></td>';
			tbody += '<td>&nbsp' +item.fields.summary+'</td>';
			tbody += '<td>&nbsp' +item.fields.status.name+'</td>';
			var fixVersions = "";
			for(k in item.fields.fixVersions){
				if(k == 0) {
					fixVersions +=item.fields.fixVersions[k].name;
				} else {
					fixVersions +=", "+item.fields.fixVersions[k].name;
				}
			}
			tbody += '<td>&nbsp' +fixVersions+'</td>';
			var components = "";
			for(k in item.fields.components){
				if(k == 0) {
					components +=item.fields.components[k].name;
				} else {
					components +=", "+item.fields.components[k].name;
				}
			}			
			tbody += '<td>&nbsp' +components+'</td>';
			tbody += '<td>&nbsp' +item.fields.created+'</td>';
			tbody += '<td>&nbsp' +item.fields.duedate+'</td></tr>\n';
			
			 
            index = i+1;
		}
		//console.log("index  "+index);
		//console.log("tbody  "+tbody);
		 
			document.getElementById(id).innerHTML = '<div width = "90%">  <div class="card"> <div class="header">    <h4 class="title">XPC List</h4> <p class="category">'+description+'</p>    </div>     <div class="content">  <div class="table-full-width"><div>' + tbody + tfooter+divFooter;
		 
}

function GenerateXPCTableSmall(id,description,jqlQuery,basicAuth) {

 	const Http = new XMLHttpRequest();
	var url="proxy.php?jql="+jqlQuery+"&basicAuth="+basicAuth+"&urlType=iTrac"; 
	Http.open("GET", url,false);
	Http.setRequestHeader('authorization','Basic YXBzYTpBVlNUQDEyMzQ1NmU=');
	Http.send();

	//divHeader='<div width = "90%">  <div class="card"> <div class="header">    <h4 class="title">XPC List</h4> <p class="category">'+description+'</p>    </div>     <div class="content">  <div class="table-full-width"><div>';
	divFooter='</div></div>  </div></div>  </div>';
	var tbody = '<table border="1" width="90%" align="Center" cellpadding="10">\n<tr><th> &nbspKey</th><th> &nbspSummary </th><th> &nbspStatus </th><th>&nbsp Due Date</th></tr>'
	var tfooter = '</table width = "90%" ">';

	
		response= Http.response;
		obj = JSON.parse(response); 
		index =0; 
		for(i in obj.issues) {
			if(i<7) {
			tbody += '<tr>';
			item =  obj.issues[i];
			//console.log("item.key  "+item.key);
			tbody += '<td>&nbsp <a href="https://itrac.eur.ad.sag/browse/'+item.key+'"  target="_blank">'+item.key+'</a></td>';
			tbody += '<td>&nbsp' +item.fields.summary+'</td>';
			tbody += '<td>&nbsp' +item.fields.status.name+'</td>';
			tbody += '<td>&nbsp' +item.fields.duedate+'</td></tr>\n';
			
			 
            index = i+1;
			}
		}
		//console.log("index  "+index);
		//console.log("tbody  "+tbody);
		 
			document.getElementById(id).innerHTML =   tbody + tfooter;
		 
			 
			
	

	//console.log(theader + tbody + tfooter +id);


}

 

	//GenerateXPCTable("ActiveXPCs", "Active XPC's List", 'https://itrac.eur.ad.sag/rest/api/2/search?jql=Project%20in%20(%27XPC%20Process%27)%20AND%20type%20in%20(%27User%20story%27)%20AND%20status%20in%20(Implementing%2C%20New)%20AND%20fixVersion%20%3D%27Approved%20in%20CCM%27%20ORDER%20BY%20key%20DESC%2C%20due%20ASC%2C%20updated%20%20DESC');
	
 


