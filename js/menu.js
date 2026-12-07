/* 
	- Document: menu.js
	- Version:  1.0
	- Date: 	October 18, 2016
	- Client:   Kelp Creative
	- Author:   Charles Cuno III 
	- Notes:	Basic Menu
*/

document.addEventListener('DOMContentLoaded', function () {  
  
    // burger
	var Burger = document.querySelector(".menu-svg-bkg-burger");
	// menu
    var Menu = document.querySelector(".menu");
	// media query
	//var Media = window.matchMedia( "(min-width: 900px)" );
	
	
	// Listen for burger click
	Burger.addEventListener('click', function(e){
	
	  // toggle menu if clicked
	  Menu.classList.toggle('active');
	  
	  // toggle button image
	  Burger.classList.toggle('menu-svg-bkg-close');
	  
	  
	  // media query
	  //Media.addListener(checkMedia);
	  e.preventDefault();
    }, false);
	
	
	
	// Listen for burger touch
	Burger.addEventListener('touchend', function(e){
	  Menu.classList.toggle('active');
	  Burger.classList.toggle('menu-svg-bkg-close');
	  //Media.addListener(checkMedia); 
	  e.preventDefault();
    }, false);
	
	function checkMedia() {
			if (Media.matches) {
			  // toggle menu if media query
			  Menu.classList.toggle('active');
			  Burger.classList.toggle('menu-svg-bkg-close');

			  return false; 
			  
			}
			
	}
	
		
	});




