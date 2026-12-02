# Tintahori Ideal School Website

React + TypeScript + Vite ভিত্তিক প্রাথমিক স্কুল ওয়েবসাইট। GitHub-এ source code রাখা এবং Vercel-এ deploy করার উপযোগী।

## অন্তর্ভুক্ত
- বাংলা, মোবাইল-রেসপনসিভ public website
- Home, About, Notice, Admission, Teachers, Results, Gallery পেজের প্রাথমিক কাঠামো
- Firebase Firestore থেকে `notices` collection-এর `published == true` নোটিশ পড়া
- Firebase Email/Password sign-in ভিত্তিক প্রাথমিক admin login UI
- Vercel SPA rewrite configuration

## ১. চালু করা
Node.js 20 বা তার পরের LTS সংস্করণ ইনস্টল করে project folder-এ চালান:

```bash
npm install
cp .env.example .env.local
npm run dev
```

তারপর `.env.local` ফাইলে Firebase Web App config বসান।

## ২. Firebase সংযোগ সম্পর্কে গুরুত্বপূর্ণ সতর্কতা
এই project-এর Firebase project ID পূর্বে পাওয়া তথ্য অনুযায়ী `gen-lang-client-0211434168` রাখা হয়েছে। API key ও App ID `.env.local`-এ বসাতে হবে।

**Firebase Web config গোপন সার্ভার credential নয়**, কিন্তু এটি নিজে থেকে private Firestore data পড়ার অনুমতি দেয় না। Firestore Security Rules-ই access নিয়ন্ত্রণ করে। Public website-এর জন্য কেবল প্রকাশযোগ্য তথ্য read করার অনুমতি দিন। `students`, `staff_accounts`, `admin_credentials`, marks, attendance বা ব্যক্তিগত তথ্য কখনো public read করবেন না।

বর্তমান Android অ্যাপের Authentication provider এখনও নিশ্চিত নয়। এই starter-এ Email/Password login UI আছে, কিন্তু Firebase Console-এ provider চালু করার আগে Android অ্যাপের বর্তমান login পদ্ধতি যাচাই করুন। বিদ্যমান provider/নিয়ম পরিবর্তন করবেন না।

## ৩. Firestore data
এই starter `notices` collection থেকে নিচের field ব্যবহার করে:
- `published` (boolean true হলে public list-এ দেখাবে)
- `titleBn` (string)
- `contentBn` (string)
- `category` (string)
- `noticeDate` (date/string)

অন্যান্য collection-এর schema যাচাই করে পরবর্তী ধাপে একে একে যুক্ত করতে হবে।

## ৪. GitHub-এ আপলোড
1. GitHub-এ নতুন repository তৈরি করুন।
2. এই ZIP extract করে সব ফাইল repository-তে upload করুন।
3. `.env.local` বা কোনো secret GitHub-এ upload করবেন না।
4. Vercel-এ GitHub repository import করুন।
5. Vercel Project Settings → Environment Variables-এ `.env.example`-এর `VITE_...` variables যোগ করুন।
6. Deploy করুন।

## ৫. বর্তমান সীমাবদ্ধতা
এটি একটি নিরাপদ প্রাথমিক frontend scaffold, সম্পূর্ণ production school-management system নয়। Admin dashboard, student/teacher portal, admission submission, results, attendance, payments, file uploads এবং two-way Android sync চালুর আগে প্রতিটি collection-এর schema, authentication এবং Firestore rules যাচাই করতে হবে। এই কোড কোনো বিদ্যমান database/rules পরিবর্তন করে না।
