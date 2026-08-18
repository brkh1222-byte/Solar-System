const neptune = document.querySelector(".neptune");
const uranus = document.querySelector(".uranus");
const saturn = document.querySelector(".saturn");
const jupiter = document.querySelector(".jupiter");
const mars = document.querySelector(".mars");
const earth = document.querySelector(".earth");
const venus = document.querySelector(".venus");
const mercury = document.querySelector(".mercury");
const startBtn = document.querySelector(".btn-container button:first-child");
const stopBtn = document.querySelector(".btn-container button:nth-child(2)");
const resetBtn = document.querySelector(".btn-container button:last-child");
const MercuryItself = document.querySelector(".mercury > img");
const VenusItself = document.querySelector(".venus > img");
const EarthItself = document.querySelector(".earth > img");
const MarsItself = document.querySelector(".mars > img");
const JupiterItself = document.querySelector(".jupiter > img");
const SaturnItself = document.querySelector(".saturn > img");
const UranusItself = document.querySelector(".uranus > img");
const NeptuneItself = document.querySelector(".neptune > img");
const sun = document.querySelector(".sun");

let angle2 = 0;
let angle = 0;
const speed = 0.5;
let angle3 = 0;
let angle4 = 0;
let angle5 = 0;
let angle6 = 0;
let angle7 = 0;
let angle8 = 0;

let isRunning = false;

let rotationAngle = 0;
let rotationAngle2 = 0;
let rotationAngle3 = 0;
let rotationAngle4 = 0;
let rotationAngle5 = 0;
let rotationAngle6 = 0;
let rotationAngle7 = 0;

const angularSpeed = 1.5;

function rotation() {
  rotationAngle += angularSpeed * 1.5;
  rotationAngle2 += angularSpeed * 1;
  rotationAngle3 += angularSpeed * 0.3;
  rotationAngle4 += angularSpeed * 0.7;
  rotationAngle5 += angularSpeed * 0.9;
  rotationAngle6 += angularSpeed * 1.3;
  rotationAngle7 += angularSpeed * 1.9;
  rotationAngle8 += angularSpeed * 2;

  MercuryItself.style.transform = `rotate(${rotationAngle}deg)`;
  VenusItself.style.transform = `rotate(${rotationAngle2}deg)`;
  EarthItself.style.transform = `rotate(${rotationAngle3}deg)`;
  SaturnItself.style.transform = `rotate(${rotationAngle4}deg)`;
  JupiterItself.style.transform = `rotate(${rotationAngle5}deg)`;
  NeptuneItself.style.transform = `rotate(${rotationAngle6}deg)`;
  UranusItself.style.transform = `rotate(${rotationAngle7}deg)`;
  MarsItself.style.transform = `rotate(${rotationAngle8}deg)`;

  if (isRunning) {
    rotationFrameId = requestAnimationFrame(rotation);
  }
}

function orbit() {
  angle += speed * 0.5;
  angle2 += speed * 0.5;
  angle3 += speed * 0.5;
  angle4 += speed * 0.5;
  angle5 += speed * 0.5;
  angle6 += speed * 0.5;
  angle7 += speed * 0.5;
  angle8 += speed * 0.5;
  const totalParentRotation =
    angle + angle2 + angle3 + angle4 + angle5 + angle6 + angle7 + angle8;
  sun.style.transform = `rotate(-${totalParentRotation}deg)`;
  mercury.style.transform = `rotate(${angle}deg)`;
  venus.style.transform = `rotate(${angle2}deg)`;
  earth.style.transform = `rotate(${angle3}deg)`;
  mars.style.transform = `rotate(${angle4}deg)`;
  saturn.style.transform = `rotate(${angle5}deg)`;
  jupiter.style.transform = `rotate(${angle6}deg)`;
  neptune.style.transform = `rotate(${angle7}deg)`;
  uranus.style.transform = `rotate(${angle8}deg)`;
  if (isRunning) requestAnimationFrame(orbit);
}
function cease() {
  cancelAnimationFrame(rotation);
  cancelAnimationFrame(orbit);
  isRunning = false;
}
function reset() {
  setTimeout(() => {
    angle = 0;
    angle2 = 0;
    angle3 = 0;
    angle4 = 0;
    angle5 = 0;
    angle6 = 0;
    angle7 = 0;
    angle8 = 0;
    mercury.style.transform = `rotate(${angle}deg)`;
    venus.style.transform = `rotate(${angle2}deg)`;
    earth.style.transform = `rotate(${angle3}deg)`;
    mars.style.transform = `rotate(${angle4}deg)`;
    saturn.style.transform = `rotate(${angle5}deg)`;
    jupiter.style.transform = `rotate(${angle6}deg)`;
    neptune.style.transform = `rotate(${angle7}deg)`;
    uranus.style.transform = `rotate(${angle8}deg)`;
    cease();
  }, 500);
}
startBtn.addEventListener("click", () => {
  if (isRunning === false) {
    isRunning = true;
    orbit();
    rotation();
  }
});

stopBtn.addEventListener("click", () => {
  if (isRunning === true) {
    cease();
  }
});

resetBtn.addEventListener("click", () => {
  reset();
});
