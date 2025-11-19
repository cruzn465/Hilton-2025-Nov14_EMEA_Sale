//IIFE TO EXTRACT DIMENSION DATA
var dimensions = (function(){
    var str = document.querySelectorAll("[name='ad.size']")[0].getAttributeNode("content").value;
    var widthMatch = /width\=(\d+)/.exec(str);
    var heightMatch = /height\=(\d+)/.exec(str);
    return {
        width: parseInt(widthMatch[1]),
        height: parseInt(heightMatch[1])
    }
  })();
  
  var tl;
  var stopWatch;
  
  //INITIALIZE
  function init(){
  
  // Helper function for FOUC
  let domReady = (cb) => {
    document.readyState === 'interactive' || document.readyState === 'complete'
    ? cb()
    : document.addEventListener('DOMContentLoaded', cb);
  };
  
  
  
  domReady(() => {
    // Display body when DOM is loaded
    document.body.style.visibility = 'visible';
  });
  
  IDsToVars();
  
  container.style.width = dimensions.width + 'px';
  container.style.height = dimensions.height + 'px';
  
  //set timeline
  tl = new TimelineLite();
  tl.addLabel("start")
  
  // set variables here
  // i.e.
  // .set([c1_a_2x, c1_b_2x], { opacity: 0, x: 80, force3D: true })
  
  addListeners();
  
  animate();
  }
  
  function addListeners(){
  }
  
  //ANIMATE
  function animate(){
  stopWatch=new Date().getTime(); 
  
  //timeline animation here
  tl
  // f1 f2
  // .staggerFrom([c1_2x,c2_2x],0.6,{opacity:0,ease:Power1.easeIn},0.8,"+=.2")
  .staggerFrom([c1_2x,c2_2x],0.6,{opacity:0,ease:Power1.easeIn},0.9,"+=.2")

  // f3 purple star expands and fills banner
  .to(star,.7,{scale:15,x:-150,y:100,ease:Power3.easeIn},"+=.7")

  // c3 & logo fade out
  // .to([c3_2x,bottom_logo_2x,cta_2x],0.3,{opacity:0,ease:Power1.easeOut},"+=1")
  .to([c3_2x,bottom_logo_2x,cta_2x],0.3,{opacity:0,ease:Power1.easeOut},"+=1.5")

  // f4 spark logo fades in 
  .from([logo_2x,starWhite,efCta_2x],0.3,{opacity:0,ease:Power1.easeIn},"+=.3")

  // // starWhite anim 
  // .to(starWhite, 0.5, { scale: 6.5, x: 20, y: 100, rotation: 30, ease: Power1.easeIn }, "+=.4")
  // .to(starWhite, 0.6, { x: 5000, y: 20, rotation: 100, ease: Power1.easeIn }, "sp-=.1")
  // starWhite anim SLOW
  .to(starWhite, 0.5, { scale: 6.5, x: 20, y: 100, rotation: 30, ease: Power1.easeIn }, "+=.6")
  .to(starWhite, 0.6, { x: 5000, y: 20, rotation: 100, ease: Power1.easeIn }, "sp-=.1")


  // cover copy
  .from(spark_cover, 0.5, { width: 0, ease: Power1.easeIn }, "sp-=.2")
  .to([logo_2x,starWhite,],0.3,{opacity:0,ease:Power1.easeIn},"+=.3")

  // ef spark logo fades out, hilton fades in
  .from(logoH_2x,0.3,{opacity:0,ease:Power1.easeIn},"+=.1")

  //.call(returnTimer)
  }
  
  function returnTimer(){
  stopWatch=((new Date().getTime())-stopWatch)*.001;
  console.log(stopWatch+" seconds");
  }
  
// RM FXNS
// function myFunction() {
//   Enabler.exit('BackgroundExit');
// }

// function exitClickHandler() {
//   Enabler.exit('BackgroundExit');
// }
function clickThrough(){
    window.open(clicktag);
}
  
  //SET IDs IN DOM TO GLOBAL VARIABLES
  function IDsToVars(){
  var allElements = document.getElementsByTagName("*");
  
  for (var q = 0; q<allElements.length; q++){
     var el = allElements[q];
     if (el.id){
        window[el.id]=document.getElementById(el.id);
    }
  }
  };