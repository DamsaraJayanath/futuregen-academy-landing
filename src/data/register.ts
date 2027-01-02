import type { Lang } from "./hero";

export const register: Record<Lang, {
  title: string; name: string; mobile: string; password: string; confirm: string;
  button: string; haveAccount: string; login: string; done: string; switchTo: string;
  errors: { name: string; mobile: string; password: string; confirm: string };
}> = {
  si: {
    title: "ලියාපදිංචි වන්න",
    name: "දෙමාපියන්ගේ නම",
    mobile: "ජංගම දුරකථන අංකය",
    password: "මුරපදය",
    confirm: "මුරපදය නැවත ඇතුළත් කරන්න",
    button: "ලියාපදිංචි වන්න",
    haveAccount: "දැනටමත් ලියාපදිංචි වී තිබේද?",
    login: "ඇතුල් වන්න",
    done: "ඔබේ විස්තර නිවැරදියි. ලියාපදිංචිය තවම සක්‍රිය නැත.",
    switchTo: "English",
    errors: {
      name: "ඔබේ නම ඇතුළත් කරන්න",
      mobile: "07 හෝ +947 න් ඇරඹෙන නිවැරදි අංකයක් ඇතුළත් කරන්න",
      password: "අවම වශයෙන් අකුරු හෝ ඉලක්කම් 8ක් යොදන්න",
      confirm: "මුරපද දෙක සමාන නොවේ",
    },
  },
  en: {
    title: "Register",
    name: "Parent's name",
    mobile: "Mobile number",
    password: "Password",
    confirm: "Confirm password",
    button: "Register",
    haveAccount: "Already registered?",
    login: "Log in",
    done: "Your details look correct. Registration is not active yet.",
    switchTo: "සිංහල",
    errors: {
      name: "Enter your name",
      mobile: "Enter a valid number starting with 07 or +947",
      password: "Use at least 8 characters",
      confirm: "The passwords do not match",
    },
  },
};