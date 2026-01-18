require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to download Instagram content
app.get('/api/download', async (req, res) => {
    const { url } = req.query;

    if (!url) {
        return res.status(400).json({ error: 'URL parameter is required' });
    }

    // Check if API key is configured
    const apiKey = process.env.RAPIDAPI_KEY;
    if (!apiKey) {
        console.error('RAPIDAPI_KEY is not configured');
        return res.status(500).json({ error: 'Server is not properly configured. Please set RAPIDAPI_KEY in .env file.' });
    }

    console.log(`Processing request for: ${url}`);

    try {
        const apiUrl = `https://instagram-downloader-download-instagram-stories-videos4.p.rapidapi.com/convert?url=${encodeURIComponent(url)}`;

        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': apiKey,
                'x-rapidapi-host': 'instagram-downloader-download-instagram-stories-videos4.p.rapidapi.com'
            }
        });

        if (!response.ok) {
            console.error(`API Error: ${response.status} ${response.statusText}`);
            throw new Error(`API responded with status: ${response.status}`);
        }

        const data = await response.json();
        console.log('API Response:', JSON.stringify(data, null, 2));

        // Parse the response and extract media URL
        let result = {
            success: false,
            mediaUrl: null,
            thumbnail: null,
            title: 'Instagram Media',
            duration: 0,
            type: 'video'
        };

        // Handle various API response formats
        if (data) {
            let mediaUrl = null;
            let thumbnail = null;

            // Handle the "media" array format (most common from this API)
            if (data.media && Array.isArray(data.media) && data.media.length > 0) {
                const firstMedia = data.media[0];
                mediaUrl = firstMedia.url;
                thumbnail = firstMedia.thumbnail;
                result.type = firstMedia.type || 'video';
                result.quality = firstMedia.quality || 'HD';
            }
            // Try other possible response structures
            else if (data.url) mediaUrl = data.url;
            else if (data.download_url) mediaUrl = data.download_url;
            else if (data.video) mediaUrl = data.video;
            else if (data.result?.url) mediaUrl = data.result.url;
            else if (data.result) mediaUrl = data.result;
            else if (data.data?.video) mediaUrl = data.data.video;
            else if (data.data?.url) mediaUrl = data.data.url;
            else if (Array.isArray(data) && data[0]?.url) mediaUrl = data[0].url;
            else if (data.medias && Array.isArray(data.medias)) mediaUrl = data.medias[0]?.url;

            // Get thumbnail from other places if not set
            if (!thumbnail) {
                thumbnail = data.thumbnail || data.thumb || data.cover || data.image || '';
            }

            if (mediaUrl) {
                result.success = true;
                result.mediaUrl = Array.isArray(mediaUrl) ? mediaUrl[0] : mediaUrl;
                result.thumbnail = thumbnail;
                result.title = data.title || data.caption || data.description || 'Instagram Media';
                result.duration = data.duration || data.video_duration || 0;
                result.audio = data.audio || data.music || null;
            }
        }

        if (!result.success) {
            // Return the raw data for debugging
            console.log('Could not parse media URL from response');
            return res.status(404).json({
                error: 'Could not find download URL in API response',
                rawResponse: data
            });
        }

        res.json(result);

    } catch (error) {
        console.error('Server Error:', error.message);
        res.status(500).json({
            error: 'Failed to fetch from Instagram API',
            message: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🎬 ReelSaver Server is running!                          ║
║                                                            ║
║   Local:    http://localhost:${PORT}                         ║
║   Network:  http://YOUR_IP:${PORT}                           ║
║                                                            ║
║   Press Ctrl+C to stop the server                          ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
    `);
});
