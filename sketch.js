
let normMug;
let flowMug;
let beyMug;
let desiMug;
let dragMug;

let currentMug = 0;
let mugs = [];

let normFit;
let flowFit;
let beyFit;
let desiFit;
let dragFit;

let currentFit = 0;
let fits = [];

let normBackHair;
let flowBackHair;
let beyBackHair;
let desiBackHair;
let dragBackHair;

let currentBackHair = 0;
let backHairs = [];

let normFrontHair;
let flowFrontHair;
let beyFrontHair;
let desiFrontHair;
let dragFrontHair;

let currentFrontHair = 0;
let frontHairs = [];

let normGem;
let flowGem;
let beyGem;
let desiGem;
let dragGem;

let currentGem = 0;
let gems = [];

let normGemB;
let desiGemB;
let beyGemB;
let dragGemB;
let dragBrows;

let currentGemB = 0;
let gemBs = [];

let eyeIris;
let eyeShine;
let eyeWhite;

// Popups
let popupBasic;
let popupNorm;
let popupDesi;
let popupFlow;
let popupBey;
let popupDrag;

let popups = [];

let irisX = 0;
let irisY = 0;

let irisSpeed = 0.05;
let irisLimit = 30;

let buttClick;
let buttHair;
let buttMug;
let buttGem;
let buttFit;
let buttReset;
let buttRandom;


async function setup() {
  createCanvas(1420, 1080);

  [
    // muggy
    normMug,
    flowMug,
    beyMug,
    desiMug,
    dragMug,

    // fit
    normFit,
    flowFit,
    beyFit,
    desiFit,
    dragFit,

    // BackHair
    normBackHair,
    flowBackHair,
    beyBackHair,
    desiBackHair,
    dragBackHair,

    // FrontHair
    normFrontHair,
    flowFrontHair,
    beyFrontHair,
    desiFrontHair,
    dragFrontHair,

    // jewelry or gem
    normGem,
    flowGem,
    beyGem,
    desiGem,
    dragGem,

    // extra linked images
    normGemB,
    desiGemB,
    beyGemB,
    dragGemB,
    dragBrows,

    // eyes
    eyeIris,
    eyeShine,
    eyeWhite,

    // buttons
    buttHair,
    buttMug,
    buttGem,
    buttFit,
    buttReset,
    buttRandom,

    // popups
    popupBasic,
    popupNorm,
    popupDesi,
    popupFlow,
    popupBey,
    popupDrag,

  ] = await Promise.all([
    loadImage('norm_mug.png'),
    loadImage('flow_mug.png'),
    loadImage('bey_mug.png'),
    loadImage('desi_mug.png'),
    loadImage('drag_mug.png'),

    loadImage('norm_fit.png'),
    loadImage('flow_fit.png'),
    loadImage('bey_fit.png'),
    loadImage('desi_fit.png'),
    loadImage('drag_fit.png'),

    loadImage('norm_backHair.png'),
    loadImage('flow_backHair.png'),
    loadImage('bey_backHair.png'),
    loadImage('desi_backHair.png'),
    loadImage('drag_backHair.png'),

    loadImage('norm_frontHair.png'),
    loadImage('flow_frontHair.png'),
    loadImage('bey_frontHair.png'),
    loadImage('desi_frontHair.png'),
    loadImage('drag_frontHair.png'),

    loadImage('norm_gem.png'),
    loadImage('flow_gem.png'),
    loadImage('bey_gem.png'),
    loadImage('desi_gem.png'),
    loadImage('drag_gem.png'),

    loadImage('norm_gemB.png'),
    loadImage('desi_gemB.png'),
    loadImage('bey_gemB.png'),
    loadImage('drag_gemB.png'),
    loadImage('drag_brows.png'),

    loadImage('eye_iris.png'),
    loadImage('eye_shine.png'),
    loadImage('eye_white.png'),

    loadImage('butt_hair.png'),
    loadImage('butt_mug.png'),
    loadImage('butt_gem.png'),
    loadImage('butt_fit.png'),
    loadImage('butt_reset.png'),
    loadImage('butt_random.png'),

    loadImage('popup_basic.png'),
    loadImage('popup_norm.png'),
    loadImage('popup_desi.png'),
    loadImage('popup_flow.png'),
    loadImage('popup_bey.png'),
    loadImage('popup_drag.png'),
  ]);

  mugs = [normMug, desiMug, flowMug, beyMug, dragMug];
  fits = [normFit, desiFit, flowFit, beyFit, dragFit];

  backHairs = [
    normBackHair,
    desiBackHair,
    flowBackHair,
    beyBackHair,
    dragBackHair
  ];

  frontHairs = [
    normFrontHair,
    desiFrontHair,
    flowFrontHair,
    beyFrontHair,
    dragFrontHair
  ];

  gems = [normGem, desiGem, flowGem, beyGem, dragGem];

  gemBs = [normGemB, desiGemB, null, beyGemB, dragGemB];

  popups = [
    popupNorm,
    popupDesi,
    popupFlow,
    popupBey,
    popupDrag
  ];

  buttClick = await loadSound('buttClick.mp3');
}


function getCurrentPopup() {

  if (
    currentMug === currentFit &&
    currentMug === currentBackHair &&
    currentMug === currentFrontHair &&
    currentMug === currentGem
  ) {
    return popups[currentMug];
  } else {
    return popupBasic;
  }
}


function draw() {

  background(255, 248, 252);

  push();
  translate(-300, 0);

  image(backHairs[currentBackHair], 0, 0, 1920, 1080);

  image(eyeWhite, 0, 0, 1920, 1080);
  image(eyeIris, irisX, irisY, 1920, 1080);

  irisX = constrain(
    (mouseX + 300 - 960) * irisSpeed,
    -irisLimit,
    irisLimit
  );

  irisY = constrain(
    (mouseY - 540) * irisSpeed,
    -irisLimit,
    irisLimit
  );

  image(fits[currentFit], 0, 0, 1920, 1080);

  image(mugs[currentMug], 0, 0, 1920, 1080);

  if (gemBs[currentGemB] != null) {
    image(gemBs[currentGemB], 0, 0, 1920, 1080);
  }

  image(frontHairs[currentFrontHair], 0, 0, 1920, 1080);

  image(gems[currentGem], 0, 0, 1920, 1080);

  image(eyeShine, 0, 0, 1920, 1080);

  if (currentMug == 4) {
    image(dragBrows, 0, 0, 1920, 1080);
  }

  // butt hair
  if (mouseX + 300 > 1505 && mouseX + 300 < 1655 &&
      mouseY > 25 && mouseY < 175) {
    image(buttHair, 1492.5, 12.5, 175, 175);
  } else {
    image(buttHair, 1505, 25, 150, 150);
  }

  // butt mug
  if (mouseX + 300 > 1505 && mouseX + 300 < 1655 &&
      mouseY > 200 && mouseY < 350) {
    image(buttMug, 1492.5, 187.5, 175, 175);
  } else {
    image(buttMug, 1505, 200, 150, 150);
  }

  // butt gem
  if (mouseX + 300 > 1505 && mouseX + 300 < 1655 &&
      mouseY > 375 && mouseY < 525) {
    image(buttGem, 1492.5, 362.5, 175, 175);
  } else {
    image(buttGem, 1505, 375, 150, 150);
  }

  // butt fit
  if (mouseX + 300 > 1505 && mouseX + 300 < 1655 &&
      mouseY > 550 && mouseY < 700) {
    image(buttFit, 1492.5, 537.5, 175, 175);
  } else {
    image(buttFit, 1505, 550, 150, 150);
  }

  // butt reset
  if (mouseX + 300 > 1505 && mouseX + 300 < 1655 &&
      mouseY > 725 && mouseY < 875) {
    image(buttReset, 1492.5, 712.5, 175, 175);
  } else {
    image(buttReset, 1505, 725, 150, 150);
  }

  // butt random
  if (mouseX + 300 > 1505 && mouseX + 300 < 1655 &&
      mouseY > 900 && mouseY < 1050) {
    image(buttRandom, 1492.5, 887.5, 175, 175);
  } else {
    image(buttRandom, 1505, 900, 150, 150);
  }

  pop();

  let currentPopup = getCurrentPopup();
  image(currentPopup, 0, 0, 1320, 1080);
}


function mousePressed() {

  let buttonClicked = false;

  let clickX = mouseX + 300;

  let distHairButt = dist(clickX, mouseY, 1575, 100);

  if (distHairButt < 87.5) {

    currentBackHair = currentBackHair + 1;
    currentFrontHair = currentFrontHair + 1;
    buttonClicked = true;

    if (currentBackHair >= backHairs.length) {
      currentBackHair = 0;
    }

    if (currentFrontHair >= frontHairs.length) {
      currentFrontHair = 0;
    }
  }


  let distMugButt = dist(clickX, mouseY, 1575, 300);

  if (distMugButt < 87.5) {

    currentMug = currentMug + 1;
    buttonClicked = true;

    if (currentMug >= mugs.length) {
      currentMug = 0;
    }
  }


  let distFitButt = dist(clickX, mouseY, 1575, 625);

  if (distFitButt < 87.5) {

    currentFit = currentFit + 1;
    buttonClicked = true;

    if (currentFit >= fits.length) {
      currentFit = 0;
    }
  }


  let distGemButt = dist(clickX, mouseY, 1575, 475);

  if (distGemButt < 87.5) {

    currentGem = currentGem + 1;
    currentGemB = currentGemB + 1;
    buttonClicked = true;

    if (currentGem >= gems.length) {
      currentGem = 0;
    }

    if (currentGemB >= gemBs.length) {
      currentGemB = 0;
    }
  }


  let distResetButt = dist(clickX, mouseY, 1575, 800);

  if (distResetButt < 87.5) {

    currentMug = 0;
    currentFit = 0;
    currentBackHair = 0;
    currentFrontHair = 0;
    currentGem = 0;
    currentGemB = 0;

    buttonClicked = true;
  }


  let distRandomButt = dist(clickX, mouseY, 1575, 975);

  if (distRandomButt < 87.5) {

    currentMug = floor(random(mugs.length));
    currentFit = floor(random(fits.length));

    currentBackHair = floor(random(backHairs.length));
    currentFrontHair = currentBackHair;

    currentGem = floor(random(gems.length));
    currentGemB = currentGem;

    buttonClicked = true;
  }


  if (buttonClicked) {
    buttClick.play();
  }
}
