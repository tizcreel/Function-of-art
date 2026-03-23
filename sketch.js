let chartData = [
  { label: "Have a function", value: 31.72, color: "#231d54" },
  { label: "Not have a function", value: 26.43, color: "#009089" }
];

let total = 0;
let legendWrap;

function setup() {
  createCanvas(520, 300);
  angleMode(DEGREES);
  textFont("Open Sans");
  total = chartData.reduce((sum, item) => sum + item.value, 0);

  buildLegend();
}

function draw() {
  background("#e5f7f2");

  drawDonutChart(width / 2, 140, 200, 100);
  drawShadow(width / 2, 250);
}

function drawDonutChart(cx, cy, outerSize, innerSize) {
  let startAngle = -90;

  noStroke();

  for (let item of chartData) {
    let sliceAngle = (item.value / total) * 360;

    fill(item.color);
    arc(cx, cy, outerSize, outerSize, startAngle, startAngle + sliceAngle, PIE);

    startAngle += sliceAngle;
  }

  fill("#e5f7f2");
  circle(cx, cy, innerSize);
}

function drawShadow(cx, y) {
  noStroke();
  fill(0, 0, 0, 18);
  ellipse(cx, y, 120, 10);
}

function buildLegend() {
  legendWrap = createDiv("");
  legendWrap.id("legend");

  for (let item of chartData) {
    let row = createDiv("");
    row.class("legend-row");
    row.parent(legendWrap);

    let left = createDiv("");
    left.class("legend-left");
    left.parent(row);

    let swatch = createSpan("");
    swatch.class("swatch");
    swatch.style("background-color", item.color);
    swatch.parent(left);

    let label = createSpan(item.label);
    label.class("legend-label");
    label.parent(left);

    let value = createSpan(nf(item.value, 1, 2));
    value.class("legend-value");
    value.parent(row);
  }
}