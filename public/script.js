/**
 * ReelSaver - Frontend JavaScript
 * Created by jackale2
 */

// DOM Elements
const urlInput = document.getElementById('url-input');
const clearBtn = document.getElementById('clear-btn');
const downloadBtn = document.getElementById('download-btn');
const downloadForm = document.getElementById('download-form');
const loadingState = document.getElementById('loading-state');
const resultCard = document.getElementById('result-card');
const errorState = document.getElementById('error-state');
const resultThumbnail = document.getElementById('result-thumbnail');
const resultTitle = document.getElementById('result-title');
const resultType = document.getElementById('result-type');
const resultQuality = document.getElementById('result-quality');
const downloadLink = document.getElementById('download-link');
const newDownloadBtn = document.getElementById('new-download-btn');
const retryBtn = document.getElementById('retry-btn');
const errorMessage = document.getElementById('error-message');

// State management
let currentState = 'form'; // form, loading, result, error

// Show/hide clear button based on input
urlInput.addEventListener('input', () => {
    clearBtn.style.display = urlInput.value.length > 0 ? 'block' : 'none';
});

// Clear input
clearBtn.addEventListener('click', () => {
    urlInput.value = '';
    clearBtn.style.display = 'none';
    urlInput.focus();
});

// Handle download button click
downloadBtn.addEventListener('click', handleDownload);

// Handle enter key in input
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleDownload();
    }
});

// Handle new download button
newDownloadBtn.addEventListener('click', resetToForm);

// Handle retry button
retryBtn.addEventListener('click', resetToForm);

// Validate Instagram URL
function isValidInstagramUrl(url) {
    const patterns = [
        /instagram\.com\/p\//,
        /instagram\.com\/reel\//,
        /instagram\.com\/reels\//,
        /instagram\.com\/tv\//,
        /instagram\.com\/stories\//,
        /instagr\.am\//
    ];
    return patterns.some(pattern => pattern.test(url));
}

// Switch states
function setState(newState) {
    currentState = newState;
    
    // Hide all states
    downloadForm.style.display = 'none';
    loadingState.style.display = 'none';
    resultCard.style.display = 'none';
    errorState.style.display = 'none';
    
    // Show the target state
    switch (newState) {
        case 'form':
            downloadForm.style.display = 'flex';
            break;
        case 'loading':
            loadingState.style.display = 'block';
            break;
        case 'result':
            resultCard.style.display = 'block';
            break;
        case 'error':
            errorState.style.display = 'block';
            break;
    }
}

// Reset to form state
function resetToForm() {
    urlInput.value = '';
    clearBtn.style.display = 'none';
    setState('form');
    urlInput.focus();
}

// Handle download
async function handleDownload() {
    const url = urlInput.value.trim();
    
    // Validate input
    if (!url) {
        showError('Please enter an Instagram URL');
        urlInput.focus();
        return;
    }
    
    if (!isValidInstagramUrl(url)) {
        showError('Please enter a valid Instagram Reel, Video, or Story URL');
        return;
    }
    
    // Show loading state
    setState('loading');
    
    try {
        // Call our server API
        const response = await fetch(`/api/download?url=${encodeURIComponent(url)}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to fetch video');
        }
        
        if (!data.success || !data.mediaUrl) {
            throw new Error('Could not find download URL');
        }
        
        // Show result
        showResult(data);
        
    } catch (error) {
        console.error('Download error:', error);
        showError(error.message || 'Something went wrong. Please try again.');
    }
}

// Show result
function showResult(data) {
    // Set thumbnail
    if (data.thumbnail) {
        resultThumbnail.src = data.thumbnail;
        resultThumbnail.style.display = 'block';
    } else {
        resultThumbnail.src = '';
        resultThumbnail.style.display = 'none';
    }
    
    // Set title
    resultTitle.textContent = data.title || 'Instagram Media';
    
    // Set type badge
    resultType.textContent = data.type || 'Video';
    
    // Set quality badge
    resultQuality.textContent = data.quality || 'HD';
    
    // Set download link
    downloadLink.href = data.mediaUrl;
    downloadLink.setAttribute('target', '_blank');
    
    // Show result card
    setState('result');
}

// Show error
function showError(message) {
    errorMessage.textContent = message;
    setState('error');
}

// Add some visual polish
document.addEventListener('DOMContentLoaded', () => {
    // Focus input on page load
    setTimeout(() => {
        urlInput.focus();
    }, 500);
    
    // Add smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape to reset form
    if (e.key === 'Escape' && currentState !== 'form') {
        resetToForm();
    }
    
    // Ctrl/Cmd + V to paste and focus input
    if ((e.ctrlKey || e.metaKey) && e.key === 'v' && currentState === 'form') {
        urlInput.focus();
    }
});
