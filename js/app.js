// Video Converter Application
// Main application logic

let selectedFile = null;
let selectedFormat = 'mp4';
let selectedQuality = '1080p';
let ffmpegLoaded = false;
let conversionBusy = false;

// DOM elements
const uploadSection = document.getElementById('uploadSection');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const fileDetails = document.getElementById('fileDetails');
const convertBtn = document.getElementById('convertBtn');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// Initialize application
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    setupEventListeners();
    // Load the engine on demand so failures can be retried.
    animateContainer();
}

function setupEventListeners() {
    // Format selection
    document.querySelectorAll('.format-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.format-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            selectedFormat = option.dataset.format;
        });
    });

    // Quality selection
    document.querySelectorAll('.quality-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.quality-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedQuality = btn.dataset.quality;
        });
    });

    // File upload
    uploadSection.addEventListener('click', e => { if (!conversionBusy && e.target !== fileInput) fileInput.click(); });
    
    uploadSection.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadSection.classList.add('dragover');
    });

    uploadSection.addEventListener('dragleave', () => {
        uploadSection.classList.remove('dragover');
    });

    uploadSection.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadSection.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    // Convert button
    convertBtn.addEventListener('click', startConversion);
}

function handleFileSelect(file) {
    if (conversionBusy) return;
    selectedFile = null;
    convertBtn.disabled = true;
    fileInfo.style.display = 'none';
    // File size check
    if (file.size > 500 * 1024 * 1024) {
        showNotification('File size cannot exceed 500MB!', 'error');
        return;
    }

    // Video file check
    if (!file.type.startsWith('video/')) {
        showNotification('Please select a valid video file!', 'error');
        return;
    }

    selectedFile = file;
    displayFileInfo(file);
    convertBtn.disabled = false;
    showNotification('File selected successfully!', 'success');
}

// XSS Protection - HTML escape function
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function displayFileInfo(file) {
    const fileSize = (file.size / (1024 * 1024)).toFixed(2);
    const fileType = escapeHtml(file.type);
    const fileName = escapeHtml(file.name);
    const fileDate = new Date(file.lastModified).toLocaleDateString('en-US');

    fileDetails.innerHTML = `
        <div><strong>📁 File Name:</strong> ${fileName}</div>
        <div><strong>📦 Size:</strong> ${fileSize} MB</div>
        <div><strong>🎬 Format:</strong> ${fileType}</div>
        <div><strong>📅 Date:</strong> ${fileDate}</div>
    `;

    fileInfo.style.display = 'block';
}

async function startConversion() {
    if (!selectedFile || conversionBusy) return;
    conversionBusy = true;
    convertBtn.disabled = fileInput.disabled = true;
    progressSection.style.display = 'block';
    updateProgress(0, 'Loading FFmpeg...');
    try {
        await convertVideo(selectedFile, selectedFormat, selectedQuality);
        showNotification('Conversion completed successfully!', 'success');
    } catch (error) {
        console.error('Conversion error:', error);
        showNotification('Conversion failed: ' + error.message, 'error');
    } finally {
        conversionBusy = false;
        fileInput.disabled = false;
        convertBtn.disabled = !selectedFile;
        progressSection.style.display = 'none';
    }
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
}

function animateContainer() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.8s ease-out';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        escapeHtml,
        handleFileSelect,
        displayFileInfo
    };
}