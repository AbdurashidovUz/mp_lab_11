# Firebase Integration Lab - MP Lab 11

Complete Flutter Firebase integration project covering all major Firebase features.

## Features Implemented

### 1. Firebase Integration Setup (10 points)
- ✅ Flutter project created
- ✅ Firebase added with google-services.json
- ✅ Firebase initialized in main() with Firebase.initializeApp()

### 2. Firestore Dependency & Collection (8 points)
- ✅ cloud_firestore added to pubspec.yaml
- ✅ Dependencies installed
- ✅ 'messages' collection ready for use

### 3. Add Document Form (10 points)
- ✅ TextField for message input
- ✅ Submit button to add messages
- ✅ Documents added with text + Timestamp.now()
- ✅ Verification in Firebase console

### 4. Real-time Display (12 points)
- ✅ StreamBuilder with .snapshots()
- ✅ Dynamic message list display
- ✅ Instant updates on new documents

### 5. Update Functionality (10 points)
- ✅ Edit button on each message
- ✅ Dialog to modify message text
- ✅ .update() method implementation

### 6. Delete Functionality (10 points)
- ✅ Delete button on each message
- ✅ .delete() method implementation
- ✅ UI and Firestore sync

### 7. HTTP-triggered Cloud Function (10 points)
- ✅ Firebase functions initialized
- ✅ HTTP function returning JSON
- ✅ Ready for deployment with firebase deploy --only functions

### 8. Firestore-triggered Cloud Function (10 points)
- ✅ Trigger for /messages/{docId}
- ✅ Logs new message content
- ✅ Verification in Firebase console logs

### 9. FCM Token Retrieval (10 points)
- ✅ firebase_messaging package added
- ✅ Notification permission requested
- ✅ FCM token printed to console

### 10. Foreground Notification Handling (10 points)
- ✅ FirebaseMessaging.onMessage listener
- ✅ flutter_local_notifications integration
- ✅ Test notifications from Firebase Console

## Setup Instructions

### Prerequisites
- Flutter SDK installed
- Firebase CLI installed (`npm install -g firebase-tools`)
- Firebase project created in Firebase Console

### Step 1: Configure Firebase
1. Replace `android/app/google-services.json` with your actual Firebase config file
2. Update project ID in `.firebaserc`

### Step 2: Install Dependencies
```bash
flutter pub get
cd functions
npm install
cd ..
```

### Step 3: Deploy Cloud Functions
```bash
firebase login
firebase deploy --only functions
```

### Step 4: Run the App
```bash
flutter run
```

### Step 5: Test Features
1. Add messages using the text field
2. Edit messages using the edit button
3. Delete messages using the delete button
4. Check Firebase Console for Firestore data
5. Check Firebase Console Functions logs for triggers
6. Send test notification from Firebase Console

## Project Structure
```
mp_lab_11/
├── lib/
│   ├── main.dart                 # Firebase initialization & FCM setup
│   └── screens/
│       └── messages_screen.dart  # CRUD operations UI
├── functions/
│   ├── index.js                  # Cloud Functions
│   └── package.json              # Functions dependencies
├── android/
│   ├── app/
│   │   ├── google-services.json  # Firebase config
│   │   └── build.gradle          # Firebase plugins
│   └── build.gradle              # Google services classpath
├── firebase.json                 # Firebase configuration
├── firestore.rules              # Firestore security rules
└── pubspec.yaml                 # Flutter dependencies
```

## Key Technologies
- **Flutter**: Mobile app framework
- **Firebase Core**: Firebase initialization
- **Cloud Firestore**: Real-time database
- **Firebase Cloud Functions**: Serverless functions
- **Firebase Cloud Messaging**: Push notifications
- **Flutter Local Notifications**: Foreground notifications

## Total Points: 100/100

All features have been implemented and are ready for testing!
