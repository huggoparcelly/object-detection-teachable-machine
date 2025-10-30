const URL = "https://teachablemachine.withgoogle.com/models/M3571LESf/";

let model, webcam, labelContainer, maxPredictions;

async function init() {
  const modelURL = URL + "model.json";
  const metadataURL = URL + "metadata.json";

  // Carrega modelo e metadados
  model = await tmImage.load(modelURL, metadataURL);
  maxPredictions = model.getTotalClasses();

  // Configura a webcam
  const flip = true;
  webcam = new tmImage.Webcam(300, 225, flip);
  await webcam.setup();
  await webcam.play();
  window.requestAnimationFrame(loop);

  webcamContainer = document.getElementById("webcam-container");
  webcamContainer.appendChild(webcam.canvas);

  labelContainer = document.getElementById("label-container");
}

async function loop() {
  webcam.update();
  await predict();
  window.requestAnimationFrame(loop);
}

async function predict() {
  const prediction = await model.predict(webcam.canvas);
  let result = "";

  for (let i = 0; i < maxPredictions; i++) {
    const className = prediction[i].className;
    const probability = prediction[i].probability.toFixed(2);

    if (probability > 0.8) { 
      if (className.toLowerCase().includes("xicara")) {
        result = "☕ Hora do café!";
      } else if (className.toLowerCase().includes("garrafa")) {
        result = "🥤 Uma garrafa foi detectada!"; 
      } else if (className.toLowerCase().includes("huggo")) {
        result = "👋 Olá Huggo!";
      } else if (className.toLowerCase().includes("caneta")) {
        result = "🖊️ Uma caneta foi detectada!";
      }else if (className.toLowerCase().includes("mouse")) {
        result = "🖱️ Um mouse foi detectado!";
      } else {
            result = "🔍 Detectando...";
        }
    }
  }

  labelContainer.innerHTML = `<div class="${result.includes('café') ? 'coffee' : ''}">${result}</div>`;
}

init();
