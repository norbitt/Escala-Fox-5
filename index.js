const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const cors = require('cors');
const { createWorker } = require('tesseract.js');

const app = express();
app.use(cors());

// Multer em memória
const upload = multer({ storage: multer.memoryStorage() });

// Inicializa worker Tesseract uma vez
const worker = createWorker({
  logger: m => {
    // console.log(m); // descomente para debug
  }
});

(async () => {
  await worker.load();
  await worker.loadLanguage('por');
  await worker.initialize('por');
})();

// Endpoint de OCR
app.post('/ocr', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhuma imagem enviada' });
    }

    // Pré-processamento com sharp: redimensiona, converte para grayscale e aumenta contraste
    let imgBuffer = req.file.buffer;
    const image = sharp(imgBuffer);
    const metadata = await image.metadata();

    // Reduz dimensão se muito grande
    const maxDim = 1600;
    let resizeOptions = {};
    if (metadata.width && metadata.height && Math.max(metadata.width, metadata.height) > maxDim) {
      if (metadata.width >= metadata.height) resizeOptions.width = maxDim;
      else resizeOptions.height = maxDim;
    }

    let processed = image
      .greyscale()
      .normalize() // melhora contraste
      .sharpen();

    if (resizeOptions.width || resizeOptions.height) {
      processed = processed.resize(resizeOptions);
    }

    const processedBuffer = await processed.png().toBuffer();

    // Executa OCR (pode demorar alguns segundos)
    const { data: { text } } = await worker.recognize(processedBuffer, { tessjs_create_pdf: '0' });

    // Retorna o texto bruto para o app
    return res.json({ text });
  } catch (err) {
    console.error('Erro OCR:', err);
    return res.status(500).json({ error: 'Erro ao processar OCR' });
  }
});

// rota health
app.get('/', (req, res) => res.send('OCR server OK'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`OCR server rodando na porta ${PORT}`);
});
