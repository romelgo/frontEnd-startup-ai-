# Firebase Setup Guide

This guide will help you set up Firebase for the SecureView AI application.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project"
3. Enter project name: `seguridad-ai` (or your preferred name)
4. Disable Google Analytics (optional for MVP)
5. Click "Create project"

## Step 2: Enable Firestore Database

1. In your Firebase project, go to **Build** > **Firestore Database**
2. Click "Create database"
3. Select **Start in test mode** (for development)
   - Note: Update security rules for production!
4. Choose a location (select closest to your users)
5. Click "Enable"

### Firestore Security Rules (Development)

For development, use these permissive rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Firestore Security Rules (Production)

For production, use stricter rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Alerts collection
    match /alerts/{alertId} {
      // Allow authenticated users to read all alerts
      allow read: if request.auth != null;
      
      // Allow authenticated users to create alerts
      allow create: if request.auth != null;
      
      // Allow authenticated users to update alerts they're assigned to
      allow update: if request.auth != null && 
                      (request.auth.uid == resource.data.assignedTo ||
                       request.auth.token.role == 'admin');
      
      // Only admins can delete
      allow delete: if request.auth != null && 
                      request.auth.token.role == 'admin';
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                     (request.auth.uid == userId || 
                      request.auth.token.role == 'admin');
    }
  }
}
```

## Step 3: Enable Authentication

1. Go to **Build** > **Authentication**
2. Click "Get started"
3. Enable **Email/Password** sign-in method
4. (Optional) Enable **Google** sign-in method

## Step 4: Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the **Web** icon (`</>`)
4. Register your app with a nickname (e.g., "SecureView AI Web")
5. Copy the Firebase configuration object

## Step 5: Configure Environment Variables

1. Copy `.env.example` to `.env` in your project root:
   ```bash
   cp .env.example .env
   ```

2. Add your Firebase configuration to `.env`:
   ```env
   VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   ```

## Step 6: Create Initial Users

### Option 1: Using Firebase Console

1. Go to **Authentication** > **Users**
2. Click "Add user"
3. Enter email and password
4. Click "Add user"

### Option 2: Using the App

1. Start your development server: `npm run dev`
2. Navigate to the registration page
3. Create a new account

## Step 7: Set User Roles (Optional)

To set admin roles, you need to add custom claims:

1. Go to **Firestore Database**
2. Create a document in the `users` collection:
   ```
   Collection: users
   Document ID: [user-uid]
   Fields:
     - role: "admin" (or "cliente")
     - email: "user@example.com"
     - displayName: "User Name"
     - createdAt: [timestamp]
   ```

## Step 8: Test the Connection

1. Start your app: `npm run dev`
2. Login with your credentials
3. Navigate to the Cameras page
4. Check browser console for any Firebase errors
5. Navigate to Alerts page
6. Verify that alerts are being saved to Firestore

## Firestore Collections Structure

### alerts

```typescript
{
  incidentId: "INC-2025-001",
  type: "persona_sospechosa",
  severity: "high",
  status: "open",
  cameraId: "camera-1",
  cameraName: "Camera 1",
  zone: "Zone 1",
  description: "Persona detectada en Zone 1 (Track ID: 1)",
  detectedObjects: [
    {
      class: "person",
      trackId: 1,
      confidence: 0.95
    }
  ],
  timestamp: Timestamp,
  assignedTo: null,
  resolvedAt: null,
  createdAt: Timestamp
}
```

### users

```typescript
{
  email: "user@example.com",
  displayName: "User Name",
  role: "admin" | "cliente",
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Troubleshooting

### Error: "Missing or insufficient permissions"

**Solution**: Check your Firestore security rules. For development, use test mode rules.

### Error: "Firebase: Error (auth/...)"

**Solution**: Verify your Firebase configuration in `.env` file. Make sure all values are correct.

### Alerts not saving

**Solution**: 
1. Check browser console for errors
2. Verify Firestore is enabled
3. Check security rules allow writes
4. Ensure user is authenticated

### Can't see alerts in Firestore

**Solution**:
1. Go to Firebase Console > Firestore Database
2. Check if `alerts` collection exists
3. If not, trigger a detection to create an alert
4. Refresh the Firestore console

## Production Checklist

Before deploying to production:

- [ ] Update Firestore security rules (use production rules above)
- [ ] Enable Firebase App Check for additional security
- [ ] Set up Firebase Hosting for deployment
- [ ] Configure proper CORS settings
- [ ] Set up Firebase Functions for backend logic (future)
- [ ] Enable Firebase Analytics (optional)
- [ ] Set up monitoring and alerts
- [ ] Configure backup strategy for Firestore
- [ ] Review and optimize Firestore indexes
- [ ] Set up proper authentication flows
- [ ] Implement rate limiting

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)

## Support

For Firebase-specific issues, refer to:
- [Firebase Support](https://firebase.google.com/support)
- [Stack Overflow - Firebase](https://stackoverflow.com/questions/tagged/firebase)
