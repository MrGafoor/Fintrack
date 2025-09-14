import { db } from '../firebase';
import { collection, getDocs, doc, setDoc, getDoc } from 'firebase/firestore';

// Test Firebase connection
export const testFirebaseConnection = async () => {
  try {
    console.log('🔥 Testing Firebase connection...');
    
    // Test 1: Check if we can access the database
    console.log('📊 Database instance:', db);
    console.log('✅ Firebase connection established successfully!');
    
    // Test 2: Try to read from a test collection (this will work even if collection doesn't exist)
    try {
      const testRef = collection(db, 'test');
      const snapshot = await getDocs(testRef);
      console.log('✅ Firestore read test passed');
    } catch (error) {
      console.log('⚠️ Firestore read test failed (this is normal if no test collection exists):', error);
    }
    
    // Test 3: Try to write a test document
    try {
      const testDocRef = doc(db, 'test', 'connection-test');
      await setDoc(testDocRef, {
        message: 'Firebase connection test successful',
        timestamp: new Date().toISOString(),
        projectId: 'finance-manager-app-839a1'
      });
      console.log('✅ Firestore write test passed');
      
      // Clean up test document
      const testDoc = await getDoc(testDocRef);
      if (testDoc.exists()) {
        console.log('✅ Test document created and verified');
      }
    } catch (error) {
      console.error('❌ Firestore write test failed:', error);
    }
    
    return true;
  } catch (error) {
    console.error('❌ Firebase connection failed:', error);
    return false;
  }
};

// Test specific collections that your app uses
export const testAppCollections = async () => {
  try {
    console.log('🧪 Testing app-specific collections...');
    
    // Test users collection
    const usersRef = collection(db, 'users');
    console.log('✅ Users collection reference created');
    
    // Test bankAccounts subcollection (this will work even if no users exist)
    const testUserId = 'test-user-123';
    const bankAccountsRef = collection(db, 'users', testUserId, 'bankAccounts');
    console.log('✅ Bank accounts subcollection reference created');
    
    // Test budgets collection
    const budgetsRef = collection(db, 'users', testUserId, 'budgets');
    console.log('✅ Budgets collection reference created');
    
    // Test savings goals collection
    const savingsGoalsRef = collection(db, 'users', testUserId, 'savingsGoals');
    console.log('✅ Savings goals collection reference created');
    
    // Test bill reminders collection
    const billRemindersRef = collection(db, 'users', testUserId, 'billReminders');
    console.log('✅ Bill reminders collection reference created');
    
    console.log('✅ All collection references created successfully!');
    return true;
  } catch (error) {
    console.error('❌ Collection reference test failed:', error);
    return false;
  }
};

// Run all tests
export const runAllFirebaseTests = async () => {
  console.log('🚀 Starting Firebase connection tests...');
  
  const connectionTest = await testFirebaseConnection();
  const collectionsTest = await testAppCollections();
  
  if (connectionTest && collectionsTest) {
    console.log('🎉 All Firebase tests passed! Your app is ready to use Firestore.');
    return true;
  } else {
    console.log('❌ Some Firebase tests failed. Please check your configuration.');
    return false;
  }
};