# 🎬 ReelSaver - Instagram Reels & Videos Downloader

<div align="center">

![ReelSaver Hero](screenshots/hero.png)

[![MIT License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-blue.svg)](https://expressjs.com)

**Download Instagram Reels, Videos & Stories in seconds. Fast, free, and high quality!**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [API Setup](#-api-setup) • [Screenshots](#-screenshots) • [License](#-license)

</div>

---

## ✨ Features

- 🚀 **Lightning Fast** - Download videos in seconds with optimized servers
- 🔒 **100% Safe** - No login required, your data stays private
- 📺 **High Quality** - Get videos in the highest available resolution
- 🎨 **No Watermarks** - Download clean videos without any watermarks
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🌙 **Modern Dark UI** - Beautiful glassmorphism design with smooth animations

![Features](screenshots/features.png)

---

## 📋 Requirements

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher
- **RapidAPI Account** (free tier available)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/jackale2/reelsaver.git
cd reelsaver
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file and add your RapidAPI key:

```env
RAPIDAPI_KEY=your_rapidapi_key_here
PORT=3000
```

### 4. Start the Server

```bash
npm start
```

The app will be available at `http://localhost:3000`

---

## 🎯 Usage

1. **Copy the URL** - Open Instagram and copy the link to the Reel or Video you want to download
2. **Paste & Click** - Paste the URL in the input field and click the Download button
3. **Save Your Video** - Click the download button to save the video to your device

![How It Works](screenshots/how-it-works.png)

### Supported URLs

- ✅ Instagram Reels: `https://www.instagram.com/reel/...`
- ✅ Instagram Posts: `https://www.instagram.com/p/...`
- ✅ Instagram TV: `https://www.instagram.com/tv/...`
- ✅ Instagram Stories: `https://www.instagram.com/stories/...`

---

## 🔑 API Setup

This project uses the [Instagram Downloader API](https://rapidapi.com/) from RapidAPI.

### Steps to Get Your API Key:

1. Go to [RapidAPI](https://rapidapi.com/)
2. Create a free account or sign in
3. Subscribe to the "Instagram Downloader" API (free tier available)
4. Copy your API key from the dashboard
5. Add it to your `.env` file

> ⚠️ **Important**: Never commit your `.env` file to Git. It's already included in `.gitignore`.

---

## 📸 Screenshots

<details>
<summary>Click to view all screenshots</summary>

### Homepage
![Homepage](screenshots/hero.png)

### Features Section
![Features](screenshots/features.png)

### How It Works
![How It Works](screenshots/how-it-works.png)

</details>

---

## 📁 Project Structure

```
reelsaver/
├── public/              # Frontend files
│   ├── index.html       # Main HTML page
│   ├── style.css        # Stylesheets
│   └── script.js        # Frontend JavaScript
├── screenshots/         # App screenshots
├── server.js            # Express server
├── package.json         # Dependencies
├── .env.example         # Environment template
├── .gitignore           # Git ignore rules
├── LICENSE              # MIT License
└── README.md            # This file
```

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **API**: RapidAPI Instagram Downloader
- **Design**: Custom CSS with Glassmorphism & Gradient effects

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**jackale2**

- GitHub: [@jackale2](https://github.com/jackale2)

---

## 🙏 Acknowledgments

- Instagram Downloader API by RapidAPI
- Inter font by Google Fonts
- Icon design inspired by Feather Icons

---

## ⚠️ Disclaimer

This tool is for **personal use only**. Please respect copyright and content creators' rights. Do not use this tool to download and redistribute copyrighted content without permission.

---

<div align="center">

Made with ❤️ by [jackale2](https://github.com/jackale2)

</div>
