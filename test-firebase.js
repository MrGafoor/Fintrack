// Simple Firebase connection test
// Run this with: node test-firebase.js

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, getDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAdsu4RCnJj83jFekvxnJoeW8NsBl5r4H0",
  authDomain: "finance-manager-app-839a1.firebaseapp.com",
  projectId: "finance-manager-app-839a1",
  storageBucket: "finance-manager-app-839a1.firebasestorage.app",
  messagingSenderId: "491966993352",
  appId: "1:491966993352:web:f47d880762f1fcac6666fd",
  measurementId: "G-6RWF3WKSNN"
};

async function testFirebase() {
  try {
    console.log('🔥 Initializing Firebase...');
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    
    console.log('📊 Testing Firestore connection...');
    
    // Test write operation
    const testDocRef = doc(db, 'test', 'connection-test');
    await setDoc(testDocRef, {
      message: 'Firebase connection test successful',
      timestamp: new Date().toISOString(),
      projectId: 'finance-manager-app-839a1'
    });
    
    console.log('✅ Write test successful');
    
    // Test read operation
    const docSnap = await getDoc(testDocRef);
    if (docSnap.exists()) {
      console.log('✅ Read test successful');
      console.log('📄 Document data:', docSnap.data());
    }
    
    console.log('🎉 Firebase connection test completed successfully!');
    console.log('✅ Your app should work correctly now.');
    
  } catch (error) {
    console.error('❌ Firebase connection test failed:', error);
    console.log('🔧 Please check:');
    console.log('  1. Your internet connection');
    console.log('  2. Firestore is enabled in Firebase Console');
    console.log('  3. Security rules allow read/write access');
  }
}

testFirebase();
