

🚀 Life OS: Progress Tracker
Progress Tracker is a high-performance, browser-based "Operating System" designed to engineer personal discipline through data visualization and automated accountability. Unlike traditional habit trackers, this tool focuses on data sovereignty, keeping all user information synced directly to a private local database rather than a third-party cloud.

✨ Key Features
Custom Quest Editor: Dynamically add, rename, or remove habits (Quests) to align with your current goals without touching the source code.

Background Smart Alarms: Utilizes Service Workers and background persistence hacks to trigger audio alerts and system notifications even when the tab is minimized or throttled.

Brain Dump (Sticky Notes): A centralized area to offload mental clutter with a smooth-scrolling interface that maintains layout integrity.

Hard Drive Sync: Leverages the File System Access API to create a secure, real-time link between the web application and a local database.json file on your machine.

Live Analytics: Real-time data visualization via Chart.js to track consistency and performance streaks at a glance.

Zen Zone: A dedicated space for motivational framing, providing a randomized quote on every refresh to set a deliberate mindset.

🛠️ Technology Stack
Frontend: HTML5, CSS3 (Flexbox/Grid), JavaScript (ES6+).

Data Visualization: Chart.js.

Background Processing: Service Workers for notification management.

Persistence: LocalStorage (Browser Cache) and File System Access API (Local Disk).

🚀 Getting Started
To run the Progress Tracker locally with full functionality (including background alarms and file syncing), follow these steps:

Clone the Repository:

Bash

git clone https://github.com/yourusername/progress-tracker.git
Open in VS Code: Launch the folder in your preferred code editor.

Run via Live Server: * This project requires an HTTPS or local server environment to enable Service Workers and File API access.

Install the "Live Server" extension in VS Code.

Right-click index.html and select "Open with Live Server".

Link Your Database:

Click the "📂 LINK DATABASE FILE" button in the sidebar.

Create or select a blank .json file on your computer to begin real-time syncing.

🛡️ Privacy & Security
This application is built on the principle of Local-First software. No data is ever sent to a server. Your habits, notes, and schedules remain entirely on your own hardware.

Developed by: [Sreeram Sushanth]
