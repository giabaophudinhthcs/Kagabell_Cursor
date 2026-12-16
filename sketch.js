// (mouseX, mouseY) : mouse position

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background("#000000");

  // detect if mouse is pressed
  // Pressed -> display cyan cursor
  // No pressed -> display white cursor
  if (mouseIsPressed){
    fill("#00FFFF");
  }else{
    fill("#FFFFFF");
  }

  // Draw a circle with the center is at the position of the mouse
  circle(mouseX, mouseY, 30);
}