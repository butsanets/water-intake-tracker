# Water Intake Tracker

## Overview
The Water Intake Tracker is a mobile application designed to help users monitor and manage their daily water intake. The app provides a user-friendly interface to track water consumption, view historical data, and customize settings according to individual preferences.

## Features
- Track daily water intake with a simple button interface.
- View historical water intake data over time.
- Customize daily water intake goals and notification preferences.
- User-friendly navigation between different screens.

## Project Structure
```
water-intake-tracker
├── src
│   ├── components
│   │   └── WaterIntakeButton.js
│   ├── screens
│   │   ├── HomeScreen.js
│   │   ├── HistoryScreen.js
│   │   └── SettingsScreen.js
│   ├── context
│   │   └── WaterIntakeContext.js
│   ├── utils
│   │   └── dateHelpers.js
│   ├── storage
│   │   └── AsyncStorageHelpers.js
│   └── App.js
├── package.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd water-intake-tracker
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
- Launch the app on your mobile device or emulator.
- Use the Home Screen to log your water intake.
- Navigate to the History Screen to view past intake records.
- Adjust your settings in the Settings Screen to meet your hydration goals.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.