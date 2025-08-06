
const MODEL_PATH = "./";

let model, labelContainer, maxPredictions;

// Carrega o modelo ao iniciar a página
window.onload = async function() {
    const modelURL = MODEL_PATH + "model.json";
    const metadataURL = MODEL_PATH + "metadata.json";
    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();
    labelContainer = document.getElementById("label-container");
    labelContainer.innerHTML = "";
    for (let i = 0; i < maxPredictions; i++) {
        labelContainer.appendChild(document.createElement("div"));
    }
    document.getElementById("image-upload").addEventListener("change", handleImageUpload);
};

async function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Exibe a imagem selecionada
    const img = document.createElement("img");
    img.id = "uploaded-image";
    img.width = 200;
    img.height = 200;
    img.onload = async () => {
        await predict(img);
    };
    img.src = window.URL.createObjectURL(file);

    // Mostra a imagem na tela
    const preview = document.getElementById("image-preview");
    preview.innerHTML = "";
    preview.appendChild(img);
}

// Faz a predição usando a imagem carregada
async function predict(imgElement) {
    const prediction = await model.predict(imgElement);
    for (let i = 0; i < maxPredictions; i++) {
        // Converte para porcentagem e mostra com 1 casa decimal
        const percent = (prediction[i].probability * 100).toFixed(1);
        // Exibe: Gato: 87.3% ou Cachorro: 12.7%
        const classPrediction = `${prediction[i].className}: ${percent}%`;
        labelContainer.childNodes[i].innerHTML = classPrediction;
    }
}