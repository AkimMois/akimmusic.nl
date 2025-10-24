$( document ).ready(function() {
	var loadhash = window.location.hash.slice(1);
	
	if(loadhash=="" || loadhash=="home"){
	}
	else{
		hideAll();
		showPage(loadhash);
	}
	
	$(window).bind('hashchange', function () { //detect hash change
        var hash = window.location.hash.slice(1); //hash to string (= "myanchor")
        hideAll();
        showPage(hash);
    });


$("#C_Wrapper #Carousel").jCarouselLite({
    btnNext: "#C_Wrapper .next",
    btnPrev: "#C_Wrapper .prev"
});

var Text = [
			"Composer specialized",
			"in electronic music,",
			"self-made instruments,",
			"music theatre and", 
			"performance art.",
			"Singing, keytar, electric organs, casio."
];
$("#Text_P").html("");

for(i=0;i<Text.length;i++){
	$("#Text_P").append("<span style=\"font-size:" + 30 /  Text[i].length + "em;\">" + Text[i] + "</span><br />");
}

});

function hideAll(){
	$('#Content_Home').hide();
	$('#Content_Projects').hide();
	$('#Content_Contact').hide();
}

function showPage(a){
	if(a=="home"){
		$('#Content_Home').fadeIn();
	}
	else if(a=="projects"){
		$('#Content_Projects').fadeIn();
	}
	else if(a=="contact"){
		$('#Content_Contact').fadeIn();
	}
	else{
		$('#Content_Home').fadeIn();
	}
}