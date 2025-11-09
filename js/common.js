class ImageProcessor {
    constructor(originalCanvasId = 'originalCanvas', modifiedCanvasId = 'canvas') {
        this.originalCanvas = document.getElementById(originalCanvasId);
        this.originalCtx = this.originalCanvas.getContext('2d');
        this.canvas = document.getElementById(modifiedCanvasId);
        this.ctx = this.canvas.getContext('2d');
        this.img = null;
    }

    loadImage(url = 'https://picsum.photos/400/300') {
        return new Promise((resolve) => {
            this.img = new Image();
            this.img.crossOrigin = "anonymous";
            this.img.src = url;
            this.img.onload = () => {
                this.originalCanvas.width = this.img.width;
                this.originalCanvas.height = this.img.height;
                this.canvas.width = this.img.width;
                this.canvas.height = this.img.height;
                this.originalCtx.drawImage(this.img, 0, 0);
                this.ctx.drawImage(this.img, 0, 0);
                resolve();
            };
        });
    }

    resetImage() {
        this.ctx.drawImage(this.originalCanvas, 0, 0);
    }

    getImageData() {
        return this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    }

    putImageData(imageData) {
        this.ctx.putImageData(imageData, 0, 0);
    }

    updateUIValue(element, value, precision = 1) {
        if (typeof element === 'string') {
            element = document.getElementById(element);
        }
        element.textContent = parseFloat(value).toFixed(precision);
    }
}

class MatrixProcessor extends ImageProcessor {
    applyConvolution(kernel, normalize = false) {
        if (normalize) {
            const sum = kernel.reduce((a, b) => a + b, 0);
            if (sum !== 0) {
                kernel = kernel.map(v => v / sum);
            }
        }

        const imageData = this.getImageData();
        const data = imageData.data;
        const width = this.canvas.width;
        const height = this.canvas.height;
        const original = new Uint8ClampedArray(data);

        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                let sum = 0;
                let idxKernel = 0;

                for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                        const idx = ((y + ky) * width + (x + kx)) * 4;
                        const gray = (original[idx] + original[idx + 1] + original[idx + 2]) / 3;
                        sum += gray * kernel[idxKernel++];
                    }
                }

                const magnitude = Math.min(255, Math.abs(sum));
                const idx = (y * width + x) * 4;
                data[idx] = magnitude;
                data[idx + 1] = magnitude;
                data[idx + 2] = magnitude;
            }
        }

        this.putImageData(imageData);
    }
}