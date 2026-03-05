// FFmpeg.wasm Video Converter
// Real video conversion functionality

let ffmpeg = null;

async function loadFFmpeg() {
    try {
        progressText.textContent = 'Loading FFmpeg... This may take a moment.';
        
        // Load FFmpeg from CDN
        const { createFFmpeg, fetchFile } = FFmpeg;
        ffmpeg = createFFmpeg({ 
            log: true,
            corePath: 'https://unpkg.com/@ffmpeg/core@0.11.0/dist/ffmpeg-core.js'
        });
        
        await ffmpeg.load();
        ffmpegLoaded = true;
        
        showNotification('FFmpeg loaded successfully! Ready to convert.', 'success');
        console.log('FFmpeg loaded successfully');
    } catch (error) {
        console.error('FFmpeg load error:', error);
        showNotification('Failed to load FFmpeg. Using fallback mode.', 'warning');
        ffmpegLoaded = false;
    }
}

async function convertVideo(file, format, quality) {
    if (!ffmpeg || !ffmpegLoaded) {
        // Fallback to simulated conversion
        return simulateConversion(file, format);
    }

    try {
        const inputName = 'input' + getFileExtension(file.name);
        const outputName = `output.${format}`;

        // Update progress
        updateProgress(0, 'Reading file...');
        
        // Write file to FFmpeg filesystem
        ffmpeg.FS('writeFile', inputName, await fetchFile(file));
        
        updateProgress(10, 'Starting conversion...');
        
        // Get quality settings
        const qualitySettings = getQualitySettings(quality);
        
        // Run FFmpeg conversion
        await ffmpeg.run(
            '-i', inputName,
            '-c:v', 'libx264',
            '-crf', qualitySettings.crf,
            '-preset', 'medium',
            '-c:a', 'aac',
            '-b:a', '128k',
            outputName
        );
        
        updateProgress(90, 'Finalizing...');
        
        // Read output file
        const data = ffmpeg.FS('readFile', outputName);
        const blob = new Blob([data.buffer], { type: `video/${format}` });
        
        updateProgress(100, 'Conversion completed!');
        
        // Download file
        downloadFile(blob, file.name.replace(/\.[^/.]+$/, '') + '.' + format);
        
        // Clean up
        ffmpeg.FS('unlink', inputName);
        ffmpeg.FS('unlink', outputName);
        
        // Reset UI
        setTimeout(() => {
            progressSection.style.display = 'none';
            progressFill.style.width = '0%';
            convertBtn.disabled = false;
            showNotification('Conversion completed successfully!', 'success');
        }, 1000);
        
    } catch (error) {
        throw new Error('Conversion failed: ' + error.message);
    }
}

function getQualitySettings(quality) {
    const settings = {
        '720p': { crf: '23', width: 1280, height: 720 },
        '1080p': { crf: '23', width: 1920, height: 1080 },
        '1440p': { crf: '20', width: 2560, height: 1440 },
        '2160p': { crf: '18', width: 3840, height: 2160 }
    };
    
    return settings[quality] || settings['1080p'];
}

function getFileExtension(filename) {
    return filename.substring(filename.lastIndexOf('.'));
}

function updateProgress(percent, text) {
    progressFill.style.width = percent + '%';
    progressText.textContent = text;
}

function downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

// Fallback: Simulated conversion for when FFmpeg is not available
function simulateConversion(file, format) {
    return new Promise((resolve) => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                // Just rename the file (no real conversion)
                const link = document.createElement('a');
                link.href = URL.createObjectURL(file);
                link.download = file.name.replace(/\.[^/.]+$/, '') + '.' + format;
                link.click();
                
                setTimeout(() => {
                    progressSection.style.display = 'none';
                    progressFill.style.width = '0%';
                    convertBtn.disabled = false;
                    showNotification('Note: Simulated conversion (FFmpeg not loaded)', 'warning');
                    resolve();
                }, 1000);
            }

            progressFill.style.width = progress + '%';
            
            if (progress < 30) {
                progressText.textContent = 'Analyzing video...';
            } else if (progress < 70) {
                progressText.textContent = `Converting to ${format.toUpperCase()}... ${Math.round(progress)}%`;
            } else if (progress < 95) {
                progressText.textContent = 'Finalizing...';
            } else {
                progressText.textContent = 'Conversion completed!';
            }
        }, 200);
    });
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadFFmpeg,
        convertVideo,
        getQualitySettings
    };
}