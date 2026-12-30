export type Lang = "si" | "en";

export const hero = {
  si: {
    title: "ගෙදරදීම සන්සුන්ව ශිෂ්‍යත්වයට සූදානම් වෙමු",
    subtitle:
      "Google Gemini සහ FutureGen මඟපෙන්වීම සමඟ ඔබේ දරුවාට ගැළපෙන පුහුණු ප්‍රශ්න පත්‍ර සාදන්න.",
    primary: "දැන්ම ලියාපදිංචි වන්න",
    secondary: "නියැදිය බලන්න",
    points: ["පරිගණක දැනුම අවශ්‍ය නැත", "ස්මාර්ට්ෆෝන් එකෙන් කළ හැක", "A4 ලෙස මුද්‍රණය කළ හැක"],
    imageAlt: "නිවසේදී දරුවාට පාඩම් කිරීමට උදව් කරන මවක්",
    badge: "Google Gemini + FutureGen මඟපෙන්වීම",
    syllabus: "5 ශ්‍රේණිය නව විෂය නිර්දේශය",
    paper: "I පත්‍රය: ප්‍රශ්න 40",
    paperNote: "පිළිතුරු පත්‍රය වෙනම පිටුවක",
  },
  en: {
    title: "Prepare for the Scholarship exam calmly, at home",
    subtitle:
      "Use Google Gemini AI to make practice papers that fit your child. The eBook, video lessons and model papers are all in one place.",
    primary: "Register now",
    secondary: "See sample paper",
    points: ["No computer skills needed", "Works on your smartphone", "Print on A4"],
    imageAlt: "A mother helping her child study at home",
    badge: "Google Gemini + FutureGen guidance",
    syllabus: "New Grade 5 syllabus",
    paper: "Paper I: 40 questions",
    paperNote: "Marking scheme on a separate page",
  },
} as const;