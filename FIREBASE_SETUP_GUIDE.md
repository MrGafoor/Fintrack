# 🔥 Firebase Setup Guide for Finance Manager App

## ✅ What's Already Done

1. **Firebase Configuration Updated** - Your `src/firebase.ts` now has the correct credentials
2. **Connection Testing Added** - The app will test Firebase connection on startup
3. **Security Rules Created** - Copy the rules from `firestore-rules.txt`

## 🚀 Next Steps

### Step 1: Set Up Firestore Security Rules

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `finance-manager-app-839a1`
3. Go to **Firestore Database** → **Rules**
4. Replace the existing rules with the content from `firestore-rules.txt`
5. Click **Publish**

### Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** authentication
3. Enable **Google** authentication (optional)
4. Add your domain to authorized domains if needed

### Step 3: Create Sample Data (Optional)

Use the sample data provided earlier to create test documents in your Firestore database.

### Step 4: Test Your App

1. Run your app: `npm run dev`
2. Check the browser console for Firebase connection messages
3. Try to sign up/login to test the full flow

## 🔍 Troubleshooting

### If you see "Firebase Connection Failed":

1. **Check Firestore is enabled:**
   - Go to Firebase Console → Firestore Database
   - Make sure it's enabled for your project

2. **Check Security Rules:**
   - Make sure you've copied the rules from `firestore-rules.txt`
   - Rules should allow authenticated users to read/write their own data

3. **Check Project ID:**
   - Verify the project ID in `src/firebase.ts` matches your Firebase project

4. **Check Internet Connection:**
   - Make sure you have a stable internet connection

### If you see authentication errors:

1. **Enable Authentication:**
   - Go to Firebase Console → Authentication → Sign-in method
   - Enable Email/Password and/or Google authentication

2. **Check Authorized Domains:**
   - Add `localhost` and your domain to authorized domains

## 📊 Database Structure

Your Firestore database should have this structure:

```
users/{userId}/
├── user document
├── bankAccounts/{bankAccountId}/
│   ├── bank account document
│   ├── incomes/{incomeId}/
│   ├── expenses/{expenseId}/
│   └── monthlySummaries/{monthYear}/
├── budgets/{budgetId}/
├── savingsGoals/{goalId}/
└── billReminders/{reminderId}/
```

## 🎯 Success Indicators

When everything is working correctly, you should see:

1. **Console Messages:**
   - "🔥 Testing Firebase connection..."
   - "✅ Firebase connection established successfully!"
   - "✅ All Firebase tests passed! Your app is ready to use Firestore."

2. **App Behavior:**
   - App loads without Firebase connection errors
   - You can sign up/login successfully
   - You can add bank accounts, income, and expenses
   - Data persists between page refreshes

## 🆘 Need Help?

If you're still having issues:

1. Check the browser console for specific error messages
2. Verify your Firebase project settings
3. Make sure all the sample data is created correctly
4. Test with a simple document write/read operation

Your app is now properly connected to Firebase! 🎉
