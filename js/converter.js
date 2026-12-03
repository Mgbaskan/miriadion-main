// Real browser-side FFmpeg conversion. No simulated downloads.
let ffmpeg = null;
let ffmpegLoadPromise = null;

function getQualitySettings(quality) {
    const settings = {
        '720p': { crf: '23', width: 1280, height: 720 },
        '1080p': { crf: '23', width: 1920, height: 1080 },
        '1440p': { crf: '20', width: 2560, height: 1440 },
        '2160p': { crf: '18', width: 3840, height: 2160 }
    };
    return settings[quality] || settings['1080p'];
}

function getConversionArgs(input, output, format, quality) {
    const q = getQualitySettings(quality);
    const scale = 'scale=' + q.width + ':' + q.height + ':force_original_aspect_ratio=decrease:force_divisible_by=2';
    const codecs = {
        mp4: ['-c:v', 'libx264', '-crf', q.crf, '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart'],
        mov: ['-c:v', 'libx264', '-crf', q.crf, '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k'],
        webm: ['-c:v', 'libvpx-vp9', '-crf', String(Number(q.crf) + 8), '-b:v', '0', '-c:a', 'libopus', '-b:a', '128k'],
        avi: ['-c:v', 'mpeg4', '-q:v', Number(q.crf) <= 20 ? '3' : '5', '-c:a', 'libmp3lame', '-b:a', '128k']
    };
    if (!Object.prototype.hasOwnProperty.call(codecs, format)) throw new Error('Unsupported output format.');
    return ['-y', '-i', input, '-map', '0:v:0', '-map', '0:a:0?', '-vf', scale, ...codecs[format], output];
}

async function loadFFmpeg() {
    if (ffmpegLoaded && ffmpeg) return ffmpeg;
    if (ffmpegLoadPromise) return ffmpegLoadPromise;
    ffmpegLoadPromise = (async () => {
        try {
            if (typeof FFmpeg === 'undefined') throw new Error('FFmpeg script is unavailable.');
            if (typeof SharedArrayBuffer === 'undefined') throw new Error('Cross-origin isolation is required. Use npm start or a host with COOP and COEP headers.');
            ffmpeg = FFmpeg.createFFmpeg({
                log: false,
                corePath: 'https://unpkg.com/@ffmpeg/core@0.11.0/dist/ffmpeg-core.js'
            });
            await ffmpeg.load();
            ffmpegLoaded = true;
            return ffmpeg;
        } catch (error) {
            ffmpegLoaded = false;
            ffmpeg = null;
            throw error;
        } finally {
            ffmpegLoadPromise = null;
        }
    })();
    return ffmpegLoadPromise;
}

function getFileExtension(filename) {
    const match = filename.match(/\.[a-z0-9]{1,10}$/i);
    return match ? match[0].toLowerCase() : '';
}

function updateProgress(percent, message) {
    progressFill.style.width = percent + '%';
    progressText.textContent = message;
}

async function convertVideo(file, format, quality) {
    const engine = await loadFFmpeg();
    const input = 'input' + getFileExtension(file.name);
    const output = 'output.' + format;
    const args = getConversionArgs(input, output, format, quality);
    const mime = {mp4:'video/mp4', mov:'video/quicktime', webm:'video/webm', avi:'video/x-msvideo'};
    try {
        updateProgress(5, 'Reading video...');
        engine.FS('writeFile', input, await FFmpeg.fetchFile(file));
        engine.setProgress(({ratio}) => {
            if (Number.isFinite(ratio)) updateProgress(Math.min(95, Math.max(10, 10 + 85 * ratio)), 'Converting video...');
        });
        await engine.run(...args);
        const data = engine.FS('readFile', output);
        if (!data || !data.length) throw new Error('Encoder produced no output.');
        const blob = new Blob([data], {type: mime[format]});
        downloadFile(blob, file.name.replace(/\.[^/.]+$/, '') + '.' + format);
        updateProgress(100, 'Conversion completed.');
    } finally {
        for (const name of [input, output]) {
            try { engine.FS('unlink', name); } catch (_) {}
        }
        engine.setProgress(() => {});
    }
}

function downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {loadFFmpeg, convertVideo, getQualitySettings, getConversionArgs, getFileExtension};
}
