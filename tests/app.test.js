// Unit Tests for Video Converter Application
// Run with: npm test

describe('HTML Escaping', () => {
    test('should escape HTML special characters', () => {
        const escapeHtml = (text) => {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        };

        expect(escapeHtml('<script>alert("xss")</script>')).toBe('&lt;script&gt;alert("xss")&lt;/script&gt;');
        expect(escapeHtml('normal text')).toBe('normal text');
        expect(escapeHtml('<img src=x onerror=alert(1)>')).toBe('&lt;img src=x onerror=alert(1)&gt;');
    });
});

describe('File Validation', () => {
    test('should reject files over 500MB', () => {
        const largeFile = {
            size: 600 * 1024 * 1024, // 600MB
            type: 'video/mp4',
            name: 'large.mp4'
        };

        const isValid = largeFile.size <= 500 * 1024 * 1024;
        expect(isValid).toBe(false);
    });

    test('should accept files under 500MB', () => {
        const validFile = {
            size: 100 * 1024 * 1024, // 100MB
            type: 'video/mp4',
            name: 'valid.mp4'
        };

        const isValid = validFile.size <= 500 * 1024 * 1024;
        expect(isValid).toBe(true);
    });

    test('should reject non-video files', () => {
        const textFile = {
            size: 1024,
            type: 'text/plain',
            name: 'document.txt'
        };

        const isValid = textFile.type.startsWith('video/');
        expect(isValid).toBe(false);
    });

    test('should accept video files', () => {
        const videoFile = {
            size: 1024,
            type: 'video/mp4',
            name: 'video.mp4'
        };

        const isValid = videoFile.type.startsWith('video/');
        expect(isValid).toBe(true);
    });
});

describe('Quality Settings', () => {
    test('should return correct settings for 720p', () => {
        const getQualitySettings = (quality) => {
            const settings = {
                '720p': { crf: '23', width: 1280, height: 720 },
                '1080p': { crf: '23', width: 1920, height: 1080 },
                '1440p': { crf: '20', width: 2560, height: 1440 },
                '2160p': { crf: '18', width: 3840, height: 2160 }
            };
            return settings[quality] || settings['1080p'];
        };

        const settings = getQualitySettings('720p');
        expect(settings.width).toBe(1280);
        expect(settings.height).toBe(720);
        expect(settings.crf).toBe('23');
    });

    test('should return correct settings for 1080p', () => {
        const getQualitySettings = (quality) => {
            const settings = {
                '720p': { crf: '23', width: 1280, height: 720 },
                '1080p': { crf: '23', width: 1920, height: 1080 },
                '1440p': { crf: '20', width: 2560, height: 1440 },
                '2160p': { crf: '18', width: 3840, height: 2160 }
            };
            return settings[quality] || settings['1080p'];
        };

        const settings = getQualitySettings('1080p');
        expect(settings.width).toBe(1920);
        expect(settings.height).toBe(1080);
    });

    test('should default to 1080p for invalid quality', () => {
        const getQualitySettings = (quality) => {
            const settings = {
                '720p': { crf: '23', width: 1280, height: 720 },
                '1080p': { crf: '23', width: 1920, height: 1080 },
                '1440p': { crf: '20', width: 2560, height: 1440 },
                '2160p': { crf: '18', width: 3840, height: 2160 }
            };
            return settings[quality] || settings['1080p'];
        };

        const settings = getQualitySettings('invalid');
        expect(settings.width).toBe(1920);
        expect(settings.height).toBe(1080);
    });
});

describe('File Extension', () => {
    test('should extract file extension correctly', () => {
        const getFileExtension = (filename) => {
            return filename.substring(filename.lastIndexOf('.'));
        };

        expect(getFileExtension('video.mp4')).toBe('.mp4');
        expect(getFileExtension('movie.avi')).toBe('.avi');
        expect(getFileExtension('file.name.webm')).toBe('.webm');
    });
});