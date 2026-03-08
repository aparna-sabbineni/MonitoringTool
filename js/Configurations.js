function addSidebarElements(activeElement) {

	for (element in SidebarConfigurations.Links) {

		aElementHref = SidebarConfigurations.Links[element].aElementHref;
		pElementValue = SidebarConfigurations.Links[element].pElementValue;
		iElementClass = SidebarConfigurations.Links[element].iElementClass;
		liElement=document.createElement("LI");

		if(element == activeElement) {

			liElement.setAttribute('class', 'active');
		}
		linkElement=document.createElement("a");
		linkElement.setAttribute('href', aElementHref);

		var para = document.createElement("P");
		para.innerHTML = pElementValue;

		var iElement = document.createElement("I");
		iElement.setAttribute('class', iElementClass);
		linkElement.appendChild(iElement);
		linkElement.appendChild(para);
		liElement.appendChild(linkElement);
		document.getElementById("nav").appendChild(liElement);
	}
}

function addHeaderLink(configurationName) {
	if(HeaderLinks.Configurations[configurationName] != null) {
		Name = HeaderLinks.Configurations[configurationName].Name;
		Link =HeaderLinks.Configurations[configurationName].Link;

		linkElement=document.createElement("a");
		linkElement.setAttribute('href', Link);
		linkElement.setAttribute('target',"_blank");
		var para = document.createElement("P");
		para.innerHTML = Name;

		var liElement = document.createElement("LI");

		linkElement.appendChild(para);
		liElement.appendChild(linkElement);
		document.getElementById("nav navbar-nav navbar-right").appendChild(liElement);
	}
}

function addBVTListDropdown(activeOption) {
	
	
		
	divElement=document.createElement("div");
	divElement.setAttribute('class',"dropdown");
	
	liElement=document.createElement("li");
	liElement.setAttribute('class',"dropbtn");	
	liElement.innerHTML = '&nbsp; &nbsp;BVT List';
	bElement=document.createElement("b");
	bElement.setAttribute('class',"caret");
	liElement.appendChild(bElement);
	divElement.appendChild(liElement);
	
	divElement2=document.createElement("div");
	divElement2.setAttribute('class',"dropdown-content");
	
	for( setupName in BVTListConfigurations.Configurations) {
	 
        xamppURL = BVTListConfigurations.Configurations[setupName].xamppURL;
		htmlPath = BVTListConfigurations.Configurations[setupName].htmlPath
		
		liElement2=document.createElement("li");
		if(setupName == activeOption){
			liElement2.setAttribute('class',"active");	
		}
		aElement=document.createElement("a");
	    aElement.setAttribute('href',xamppURL+htmlPath);
		aElement.innerHTML = setupName;
	    liElement2.appendChild(aElement); 
		divElement2.appendChild(liElement2); 
	}
	divElement.appendChild(divElement2);
	document.getElementById("nav navbar-nav navbar-right").appendChild(divElement);
}

  