# **App Name**: E-Ride Davao

## Core Features:

- User Authentication and Roles: Implement secure authentication using Firebase Authentication (Email/Password) with role-based access control ('client', 'admin') and Firestore user profile storage.
- E-bike Data Management: Manage e-bike statuses (available, rented, locked), battery levels, current locations, and rental assignments using Firestore.
- Real-time GPS Tracking: Send real-time GPS coordinates from the simulated IoT e-bike system (ESP32/ESP8266, GPS Module) to Firebase Realtime Database.
- Automatic Rental Billing: Automate rental billing (₱120 first hour, ₱50 each additional hour), calculate total cost, update rental duration, and manage payment status using Firebase Cloud Functions.
- Map Integration with Live Tracking: Display live bike locations, rental stations, and highlight the nearest parking bay using the Google Maps API within the client mobile app and admin panel.
- Predictive Analytics for Optimization: Use the Gemini API as a tool to analyze rental history, identify peak usage, suggest optimal station locations, and detect unusual rental patterns.
- Real-time Notifications: Send notifications to users for rental expiration warnings, unpaid rental alerts, and bike locking confirmations using Firebase Cloud Messaging (FCM).

## Style Guidelines:

- Primary color: Vibrant green (#4CAF50) to evoke eco-friendliness and energy.
- Background color: Light green (#E8F5E9), a very low saturation version of the primary green.
- Accent color: Blue (#2196F3) to highlight key interactive elements and calls to action, while providing good contrast against the light background.
- Headline font: 'Poppins', a geometric sans-serif for a modern and fashionable look; use 'PT Sans', a humanist sans-serif, for longer lines of text.
- Use minimalist and modern icons to represent bikes, rental stations, and parking bays.
- Design a clean, intuitive mobile UI with a prominent map view for bike locations. The admin web panel should have a dashboard layout for easy analytics overview.
- Incorporate smooth transitions and subtle animations to enhance user experience, such as loading animations and map marker animations.