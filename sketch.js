let globalScene = 0;
let textHere = 0;

let font;

async function setup() {
  createCanvas(600, 500);
  // Help blind or low-vision users understand your sketch
  describe("A 600 by 500 pixel gray canvas.");

  font = await loadFont("Play-Regular.ttf");
  myFont = await loadFont("Chewy-Regular.ttf");

  wallPaper = await loadImage("gamestuff.jpg");
  mouse = await loadImage("mouse.png");
  pfp = await loadImage("icon.png");
  pfp2 = await loadImage("sailor.png");
  pfp3 = await loadImage("pfp.png");
  what = await loadImage("internetexplorer.png");
  nickjr = await loadImage("nickjr.jpg");
  game = await loadImage("bubbleg.avif");
  molly = await loadImage("molly.webp");
  wallPaper2 = await loadImage("gamewallpaper.jpg");
  wallPaper3 = await loadImage("ponyo32.jpg");
  end = await loadImage("error.jpg");
  what2 = await loadImage("browser.png");
  what3 = await loadImage("purpbrowser.png");
  mlp = await loadImage("mlp.jpg");
  mlp2 = await loadImage("mlp2.jpg");
  sailor = await loadImage("sailormoon.avif");
  mako = await loadImage("mako.webp");
  youtube1 = await loadImage("youtube.png");
  youtube2 = await loadImage("youtube2.png");
  aniV = await loadImage("vewn.png");
  aniP = await loadImage("youtubeppp.png");
  aniA = await loadImage("alien.png");
  berleezy = await loadImage("berleezy.png");
  angie = await loadImage("angie.png");
  bre = await loadImage("bre.png");

 // the skeleton
  bOne = new Button(width / 2, height / 2, 1);
  bOne2 = new Button(450,150,1);
  bTwo = new Button(420, 325, 2);
  bThree = new Button(width/2,height/2,3);
  bThree2 = new Button(450,150,3);
  bFour = new Button(420,325,4);
  bFive = new Button(width/2,height/2,5);
  bFive2 = new Button(450,150,5);
  bSix = new Button(420,325,6);

  //pop up browsers
  bSeven = new Button(215,230,7);
  bEight = new Button(300,285,8);
  bNine = new Button(390,270,9);
  bTen = new Button(235,265,10);
  bEleven = new Button(395,250,11);
  bTwelve = new Button(345,215,12);
  b13 = new Button(275,300,13);
}

function draw() {
  background("rgb(102 17 172)");

  rectMode(CENTER);

  push();
  textChange(textHere);
  pop();

  push();
  fill("rgb(122 122 122)");
  noStroke();
  rect(300, 375, 50, 100);
  pop();

  push();
  fill(255);
  strokeWeight(25);
  stroke("rgb(169 167 167)");
  rect(300, 250, 350, 250);
  pop();

  if (globalScene == 0) {
    image(wallPaper, 137, 138, wallPaper.width / 1.78, wallPaper.height / 2.57);

    image(pfp, 265, 215, pfp.width / 9, pfp.height / 9);

    push()
    fill('rgb(246 254 254)');
    stroke(2);
    rect(300,295,150,10,4);
    pop()

    push();
    noStroke();
    bOne.checkMouse();
    bOne.showButton();
    pop();

    fill(0);
    textSize(20);
    textFont(font);
    text("Start My Search", 310, 250, 150, 100);
  }

  if (globalScene == 1) {
    
    image(what, 125, 129, what.width / 1.9, what.height / 1.8);

    textFont(font);
    text("next",415,330,30,30);
    
    push();
    noStroke();
    bTwo.checkMouse();
    bTwo.showButton();
    pop();

    image(molly, 360,245,molly.width/4,molly.height/4);
    image(nickjr,145,170,nickjr.width/6,nickjr.height/6);
    image(game, 240,250,game.width/12,game.height/12);

    push()
    noStroke();
    bSeven.checkMouse();
    bSeven.showButton();
    pop()

    push()
    noStroke();
    bEight.checkMouse();
    bEight.showButton();
    pop()

    push()
    noStroke();
    bNine.checkMouse();
    bNine.showButton();
    pop()

  }

  if(globalScene == 7){ //FIRST SCREEN!!
    image(nickjr,138,137,nickjr.width/2.8,nickjr.height/3.22);
    textHere = 1;

    push()
    noStroke();
    noFill();
    bOne2.checkMouse();
    bOne2.showButton();
    pop()

    
  }

  if(globalScene == 8){
    image(what, 125, 129, what.width / 1.9, what.height / 1.8);
    textHere = 3;

    image(game, 145,177,game.width/5,game.height/5);

    push()
    noStroke();
    noFill();
    bOne2.checkMouse();
    bOne2.showButton();
    pop()


  }

  if(globalScene == 9){ //FIRST SCREEN END
    image(what, 125, 129, what.width / 1.9, what.height / 1.8);
    textHere = 4;

    image(molly, 200,200,molly.width/1.5,molly.height/1.5);

    push()
    noStroke();
    noFill();
    bOne2.checkMouse();
    bOne2.showButton();
    pop()
    
  }

  if(globalScene == 2){
  image(wallPaper2,137,138,wallPaper2.width/1.65,wallPaper2.height/1.65);

    image(pfp2, 275, 225, pfp2.width / 14, pfp2.height / 14);
    textHere = 0;

    push()
    fill('rgb(251 242 253)');
    stroke(2);
    rect(300,295,150,10,4);
    pop()
    
    push()
    noStroke();
    bThree.checkMouse();
    bThree.showButton();
    pop()

    fill(0);
    textSize(20);
    textFont(font);
    text("Start My Search", 310, 250, 150, 100);
  }

  if(globalScene == 3){
    image(what2,138,137,what2.width/1.55,what.height/2.5);
    textHere = 5;
    
    textFont(font);
    text("next",415,330,30,30);

    
    push()
    noStroke();
    bFour.checkMouse();
    bFour.showButton();
    pop()

    
    image(sailor,155,200,sailor.width/8,sailor.height/8);
    image(mlp,350,180,mlp.width/8.5,mlp.height/8.5);

    push()
    noStroke();
    bTen.checkMouse();
    bTen.showButton();
    pop()

    push()
    noStroke();
    bEleven.checkMouse();
    bEleven.showButton();
    pop()

  }

  if(globalScene == 10){
    image(what2,138,137,what2.width/1.55,what.height/2.5);
    textHere = 6;

    image(sailor,155,180,sailor.width/7,sailor.height/7);
    image(mako,350,180,mako.width/4,mako.height/4);

    push();
    noStroke();
    noFill();
    bThree2.checkMouse();
    bThree2.showButton();
    pop()
    
  }

  if(globalScene == 11){ //SCREEN ENDING 2
    image(what2,138,137,what2.width/1.55,what.height/2.5);
    textHere = 7;

  image(mlp2,150,175,mlp2.width/7.5,mlp2.height/7.5);
    image(mlp,350,200,mlp.width/7,mlp.height/7);
    
    push();
    noStroke();
    noFill();
    bThree2.checkMouse();
    bThree2.showButton();
    pop()
    
  }

  if(globalScene == 4){

    image(wallPaper3,137,138,wallPaper3.width/3.9,wallPaper3.height/3);

    image(pfp3, 275, 225, pfp3.width / 10, pfp3.height / 10);
    textHere = 0;

    push()
    fill('rgb(247 238 237)');
    stroke(2);
    rect(300,295,150,10,4);
    pop()
    
    push()
    noStroke();
    bFive.checkMouse();
    bFive.showButton();
    pop()

    fill(0);
    textSize(20);
    textFont(font);
    text("Start My Search", 310, 250, 150, 100);
  }

  if(globalScene == 5){

    image(what3,137,137,what3.width/2.05,what3.height/1.58);
    textHere = 8;
    
    textFont(font);
    text("next",415,330,30,30);

    image(youtube1,205,180,youtube1.width/8,youtube1.height/8);
    image(youtube2,145,245,youtube2.width/8,youtube2.height/8);
    
    push()
    noStroke();
    bSix.checkMouse();
    bSix.showButton();
    pop()

    push()
    noStroke();
    bTwelve.checkMouse();
    bTwelve.showButton();
    pop()

    push()
    noStroke();
    b13.checkMouse();
    b13.showButton();
    pop()
  }

  if(globalScene == 12){
    image(what3,137,137,what3.width/2.05,what3.height/1.58);
    textHere = 9;

    image(bre,235,175,bre.width/8,bre.height/8);
    image(berleezy,145,250,berleezy.width/8,berleezy.height/8);
    image(angie,270,250,angie.width/8,angie.height/8);

    push()
    noStroke();
    bFive2.checkMouse();
    bFive2.showButton();
    pop()
  }

  if(globalScene == 13){
    image(what3,137,137,what3.width/2.05,what3.height/1.58);
    textHere = 10;

    image(aniV,145,180,aniV.width/8,aniV.height/8);
    image(aniA,160,250,aniA.width/8,aniA.height/8);
    image(aniP,285,200,aniP.width/8,aniP.height/8);

    push()
    noStroke();
    bFive2.checkMouse();
    bFive2.showButton();
    pop()
  }

  if(globalScene == 6){
    textHere = 2

    image(end,137,138,end.width/5.9,end.height/5.3);
  }

  noCursor();
  image(mouse, mouseX - 7, mouseY - 2, mouse.width / 14, mouse.height / 14);
}

class Button {
  constructor(x, y, scene) {
    this.x = x;
    this.y = y;
    this.radius = 25;
    this.scene = scene;
  }

  checkMouse() {
    if (dist(this.x, this.y, mouseX, mouseY) < this.radius) {
      fill(0, 50);
      this.mouseOver = true;
    } else {
      noFill();
      this.mouseOver = false;
    }

    if (
      this.mouseOver == true &&
      this.canClick == true &&
      mouseIsPressed == true
    ) {
      this.canClick = false;
      globalScene = this.scene;
      return true;
    }

    if (mouseIsPressed == false) {
      this.canClick = true;
    }

    return false;
  }

  showButton() {
    circle(this.x, this.y, this.radius * 2);
  }
}

function textChange(val) {
  if (val == 0) {
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("Into the weird purple void....", 300, 65, 350, 80);
  }

  if(val == 1){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("If I had a Spotify Wrapped of my searches in my early childhood, my number one searched site would have been nickjr.com. (Click X to exit)", 300, 65, 350, 80);
  }

  if(val == 2){ //ending
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("Want to see what I've been up to? Click 'Click Me!' below the game window.", 300, 65, 350, 80);
}

  if(val == 3){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("It was one of the few sites I could remember how to spell on my own, and the games were really fun. The Bubble Guppies Game was my favorite, because I got to see my favorite mermaid, Millie.", 300, 65, 350, 80);
  }

  if(val == 4){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("I thought she was so pretty. The combination of her pink hair and blue tail was super cool to me. I wanted to imagine myself in her underwater world. And I think I was able to.", 300, 65, 350, 80);
  }

  if(val == 5){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("I’m not sure what drew me to them. The colors? The magic? The girliness? Maybe those were things I was searching for.", 300, 65, 350, 80);
  }

  if(val == 6){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("Sailor Moon was a friendship icon for me. Usagi might have been a brat, but I appreciated her friends always staying loyal to her despite that. Mako, Sailor Jupiter, was my favorite. She made being tall cool.", 300, 65, 350, 80);
  }

  if(val == 7){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("I always felt silly and immature having such a strong love for My Little Pony as a middle schooler. I used to stay up watching the full series on my phone, and look up fanart on my laptop.", 300, 65, 350, 80);
  }

  if(val == 8){
     rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("I dabbled in many different interests, internet fandoms, and far-reaching Twitter fame. One thing that stood consistent throughout was YouTube.", 300, 65, 350, 80);
  }

  if(val == 9){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("That hasn’t happened yet, and maybe it never will. But I’m ok with sitting on the sidelines and enjoying what others create. I can create in other ways. In ways I didn’t know I could do.", 300, 65, 350, 80);
  }

  if(val == 10){
    rect(300, 65, 350, 80);
    textFont(myFont);
    textSize(15);
    textAlign(CENTER, CENTER);
    fill(255);
    text("In particular, gaming and animation YouTube. Finding YouTubers who I was entertained by, and related to felt very special. So much so, I wanted to become one. To be another welcoming presence in this vast space.", 300, 65, 350, 80);
  }
}
