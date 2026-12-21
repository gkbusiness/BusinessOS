import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY, ALLOW_PUBLIC_SIGNUP, isSupabaseConfigured } from "./supabase-config.js";

const $ = (id) => document.getElementById(id);
const message = $("auth-message");
const configWarning = $("config-warning");
const forms = $("auth-forms");
const signedInPanel = $("signed-in-panel");
const heading = $("auth-heading");
const subheading = $("auth-subheading");
const year = $("year");
if (year) year.textContent = String(new Date().getFullYear());

const hindi = {
  "← Back to website":"← वेबसाइट पर वापस जाएँ",
  "SECURE WORKSPACE ACCESS":"सुरक्षित वर्कस्पेस एक्सेस",
  "Welcome to BusinessOS":"BusinessOS में आपका स्वागत है",
  "Authentication is not connected. The account forms will become active after Supabase configuration.":"Authentication कनेक्ट नहीं है। Supabase सेटअप के बाद लॉगिन और रिकवरी उपलब्ध होंगे; नया रजिस्ट्रेशन अभी बंद है.",
  "New account registration is paused until legal approval and secure consent recording are complete.":"कानूनी मंज़ूरी और सुरक्षित consent रिकॉर्डिंग पूरी होने तक नया रजिस्ट्रेशन बंद है.",
  "Create your BusinessOS account":"अपना BusinessOS अकाउंट बनाएँ",
  "Use an email address you can verify.":"ऐसा ईमेल पता दें जिसे आप verify कर सकें।",
  "We’ll send a secure password reset link if the account is eligible.":"यदि अकाउंट उपलब्ध है तो सुरक्षित पासवर्ड रीसेट लिंक भेजेंगे।",
  "Choose a new password for your account.":"अपने अकाउंट के लिए नया पासवर्ड चुनें।",
  "Sign in to your workspace.":"अपने वर्कस्पेस में साइन इन करें।",
  "Your account session is active.":"आपका अकाउंट सेशन सक्रिय है.",
  "Sign in or create your account to continue.":"जारी रखने के लिए साइन इन करें या अकाउंट बनाएँ।",
  "Sign in":"साइन इन","Create account":"अकाउंट बनाएँ",
  "Email address":"ईमेल पता","Password":"पासवर्ड","Full name":"पूरा नाम",
  "Create password":"पासवर्ड बनाएँ","Use at least 10 characters. Never reuse a password from another service.":"कम से कम 10 अक्षर रखें। किसी दूसरी सेवा का पुराना पासवर्ड दोबारा उपयोग न करें।",
  "Forgot password?":"पासवर्ड भूल गए?","Sign in securely":"सुरक्षित साइन इन","Create account":"अकाउंट बनाएँ",
  "Account email":"अकाउंट ईमेल","Send password reset link":"पासवर्ड रीसेट लिंक भेजें","Back to sign in":"साइन इन पर वापस जाएँ",
  "New password":"नया पासवर्ड","Update password":"पासवर्ड अपडेट करें",
  "You're signed in":"आप साइन इन हैं","Sign out":"साइन आउट",
  "By creating an account, you acknowledge that BusinessOS is under development.":"अकाउंट बनाकर आप स्वीकार करते हैं कि BusinessOS अभी विकासाधीन है।",
  "Privacy draft":"प्राइवेसी ड्राफ्ट","Terms draft":"शर्तों का ड्राफ्ट",
  "Authentication is not connected yet. Add your Supabase Project URL and publishable key in":"Authentication अभी कनेक्ट नहीं है। Supabase Project URL और publishable key यहाँ जोड़ें",
  "Authentication is not connected. The account forms will become active after Supabase configuration.":"Authentication कनेक्ट नहीं है। Supabase सेटअप के बाद अकाउंट फ़ॉर्म सक्रिय होंगे।",
  "Authentication is not connected. The account forms will become active after Supabase configuration. No account data was sent.":"Authentication कनेक्ट नहीं है। Supabase सेटअप के बाद अकाउंट फ़ॉर्म सक्रिय होंगे। कोई अकाउंट डेटा नहीं भेजा गया।",
  "Account request received. Check your email and use the verification link to activate sign-in.":"अकाउंट अनुरोध मिल गया। ईमेल में आए verification link से साइन इन सक्रिय करें।",
  "If the account exists and email delivery is enabled, a password reset link will arrive shortly.":"यदि अकाउंट मौजूद है और ईमेल डिलीवरी चालू है, तो पासवर्ड रीसेट लिंक जल्द आएगा।",
  "Please verify your email using the link sent to your inbox before signing in.":"साइन इन से पहले अपने ईमेल में आए लिंक से ईमेल verify करें।",
  "Email or password is incorrect.":"ईमेल या पासवर्ड सही नहीं है।",
  "Too many attempts. Please wait a while before trying again.":"बहुत अधिक प्रयास हुए हैं। दोबारा कोशिश करने से पहले थोड़ा इंतज़ार करें।",
  "The request could not be completed. Check your details and try again.":"अनुरोध पूरा नहीं हुआ। विवरण जाँचकर फिर कोशिश करें।",
  "Please wait…":"कृपया प्रतीक्षा करें…",
  "Your account was created and a session is active.":"आपका अकाउंट बन गया है और सेशन सक्रिय है।",
  "Password updated. Your account is ready to use.":"पासवर्ड अपडेट हो गया है। आपका अकाउंट उपयोग के लिए तैयार है।",
  "You have been signed out.":"आप साइन आउट हो गए हैं।",
  "Email link verified and your session is active.":"ईमेल लिंक verify हो गया है और आपका सेशन सक्रिय है।",
  "Secure password reset session verified. Enter your new password.":"सुरक्षित पासवर्ड रीसेट सेशन verify हो गया है। नया पासवर्ड दर्ज करें।",
  "Authentication is connected. The BusinessOS admin workspace is being built in the next implementation phase; no admin permissions are implied by signing in.":"Authentication कनेक्ट है। BusinessOS Admin Workspace अगले चरण में बनाया जा रहा है। केवल साइन इन करने से Admin अनुमति नहीं मिलती।",
  "Your account session is active.":"आपका अकाउंट सेशन सक्रिय है।",
  "Welcome":"स्वागत है"
};
const english = Object.fromEntries(Object.entries(hindi).map(([key,value])=>[value,key]));
let language = "en";
try { language = localStorage.getItem("businessos-language") === "hi" ? "hi" : "en"; } catch {}
const translate = (value) => language === "hi" ? (hindi[value] || value) : (english[value] || value);
function applyLanguage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const translated = translate(trimmed);
    if (translated !== trimmed) node.nodeValue = raw.replace(trimmed, translated);
  }
  document.documentElement.lang = language;
  document.title = language === "hi" ? "BusinessOS · सुरक्षित अकाउंट एक्सेस" : "Sign in · BusinessOS";
  const toggle = $("auth-language-toggle");
  if (toggle) {
    toggle.textContent = language === "hi" ? "English" : "हिंदी";
    toggle.setAttribute("aria-label", language === "hi" ? "Switch to English" : "हिंदी में बदलें");
  }
}
const languageToggle = $("auth-language-toggle");
if (languageToggle) languageToggle.addEventListener("click", () => {
  language = language === "hi" ? "en" : "hi";
  try { localStorage.setItem("businessos-language", language); } catch {}
  applyLanguage();
});
applyLanguage();

let supabase = null;
let activeMode = "login";
let recoverySession = false;

function showMessage(text, kind = "info") {
  message.textContent = translate(text);
  message.dataset.kind = kind;
  message.style.display = "block";
}
function clearMessage() {
  message.textContent = "";
  message.dataset.kind = "";
  message.style.display = "none";
}
function setBusy(form, busy) {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;
  button.disabled = busy;
  button.dataset.originalText ||= button.textContent;
  button.textContent = busy ? "Please wait…" : button.dataset.originalText;
}
function showMode(mode) {
  if (mode === "signup" && !ALLOW_PUBLIC_SIGNUP) mode = "login";
  activeMode = mode;
  clearMessage();
  $("login-form").hidden = mode !== "login";
  $("signup-form").hidden = mode !== "signup";
  $("recovery-form").hidden = mode !== "recovery";
  $("new-password-form").hidden = mode !== "new-password";
  $("tab-login").setAttribute("aria-selected", String(mode === "login"));
  $("tab-signup").setAttribute("aria-selected", String(mode === "signup"));
  $("tab-login").tabIndex = mode === "login" ? 0 : -1;
  $("tab-signup").tabIndex = mode === "signup" ? 0 : -1;
  $("auth-forms").querySelector(".auth-tabs").hidden = mode === "recovery" || mode === "new-password";
  heading.textContent = translate(mode === "signup" ? "Create your BusinessOS account" : mode === "recovery" ? "Reset your password" : mode === "new-password" ? "Choose a new password" : "Welcome to BusinessOS");
  subheading.textContent = translate(mode === "signup" ? "Use an email address you can verify." : mode === "recovery" ? "We’ll send a secure password reset link if the account is eligible." : mode === "new-password" ? "Choose a new password for your account." : "Sign in to your workspace.");
}
function showSignedIn(user) {
  forms.hidden = true;
  signedInPanel.hidden = false;
  $("signed-in-email").textContent = user.email || "Authenticated account";
  heading.textContent = translate("Welcome");
  subheading.textContent = translate("Your account session is active.");
}
function showSignedOut() {
  forms.hidden = false;
  signedInPanel.hidden = true;
  showMode("login");
}
function friendlyError(error) {
  const raw = String(error?.message || "");
  if (/invalid login credentials/i.test(raw)) return "Email or password is incorrect.";
  if (/email not confirmed/i.test(raw)) return "Please verify your email using the link sent to your inbox before signing in.";
  if (/user already registered/i.test(raw)) return "An account may already exist for this email. Try signing in or resetting the password.";
  if (/password should be at least/i.test(raw)) return "Choose a longer password that meets the minimum length.";
  if (/rate limit/i.test(raw)) return "Too many attempts. Please wait a while before trying again.";
  return raw ? "The request could not be completed. Check your details and try again." : "Something went wrong. Please try again.";
}

if (!isSupabaseConfigured()) {
  configWarning.style.display = "block";
  showMessage("Authentication is not connected. The account forms will become active after Supabase configuration.", "info");
  for (const form of document.querySelectorAll("form")) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      showMessage("Supabase Project URL and publishable key are not configured yet. No account data was sent.", "error");
    });
  }
  $("tab-login").addEventListener("click", () => showMode("login"));
  $("tab-signup").addEventListener("click", () => { if (ALLOW_PUBLIC_SIGNUP) showMode("signup"); });
  if (!ALLOW_PUBLIC_SIGNUP) {
    $("tab-signup").hidden = true;
    $("tab-signup").disabled = true;
    $("auth-forms").querySelector(".auth-tabs").style.gridTemplateColumns = "1fr";
  }
  $("forgot-link").addEventListener("click", () => showMode("recovery"));
  $("back-to-login").addEventListener("click", () => showMode("login"));
  showMode(new URLSearchParams(location.search).get("mode") === "recovery" ? "new-password" : "login");
  showMessage("Authentication is not connected. The account forms will become active after Supabase configuration.", "info");
} else {
  configWarning.style.display = "none";
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: "pkce"
    }
  });

  $("tab-login").addEventListener("click", () => showMode("login"));
  $("tab-signup").addEventListener("click", () => { if (ALLOW_PUBLIC_SIGNUP) showMode("signup"); });
  if (!ALLOW_PUBLIC_SIGNUP) { $("tab-signup").hidden = true; $("tab-signup").disabled = true; $("auth-forms").querySelector(".auth-tabs").style.gridTemplateColumns = "1fr"; }
  $("forgot-link").addEventListener("click", () => showMode("recovery"));
  $("back-to-login").addEventListener("click", () => showMode("login"));

  $("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(form, true);
    const { data: result, error } = await supabase.auth.signInWithPassword({
      email: String(data.get("email")).trim(),
      password: String(data.get("password"))
    });
    setBusy(form, false);
    if (error) return showMessage(friendlyError(error), "error");
    if (result.user) showSignedIn(result.user);
  });

  $("signup-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("full_name")).trim();
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    if (fullName.length < 2 || password.length < 10) return showMessage("Enter your name and a password of at least 10 characters.", "error");
    setBusy(form, true);
    const { data: result, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: location.href.split("?")[0].split("#")[0]
      }
    });
    setBusy(form, false);
    if (error) return showMessage(friendlyError(error), "error");
    if (result.session && result.user) {
      showSignedIn(result.user);
      showMessage("Your account was created and a session is active.", "success");
    } else {
      showMode("login");
      showMessage("Account request received. Check your email and use the verification link to activate sign-in.", "success");
    }
  });

  $("recovery-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email")).trim();
    setBusy(form, true);
    const redirectTo = location.href.split("?")[0].split("#")[0] + "?mode=recovery";
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    setBusy(form, false);
    if (error) return showMessage(friendlyError(error), "error");
    showMessage("If the account exists and email delivery is enabled, a password reset link will arrive shortly.", "success");
  });

  $("new-password-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();
    const form = event.currentTarget;
    const password = String(new FormData(form).get("password"));
    if (password.length < 10) return showMessage("Choose a password with at least 10 characters.", "error");
    setBusy(form, true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(form, false);
    if (error) return showMessage(friendlyError(error), "error");
    recoverySession = false;
    showMode("login");
    showMessage("Password updated. Your account is ready to use.", "success");
  });

  $("signout-button").addEventListener("click", async () => {
    $("signout-button").disabled = true;
    const { error } = await supabase.auth.signOut();
    $("signout-button").disabled = false;
    if (error) return showMessage(friendlyError(error), "error");
    showSignedOut();
    showMessage("You have been signed out.", "success");
  });

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      recoverySession = true;
      showMode("new-password");
      showMessage("Secure password reset session verified. Enter your new password.", "success");
      return;
    }
    if (event === "SIGNED_IN" && session?.user) {
      showSignedIn(session.user);
      if (new URLSearchParams(location.search).has("code")) {
        history.replaceState({}, document.title, location.pathname);
        showMessage("Email link verified and your session is active.", "success");
      }
    }
    if (event === "SIGNED_OUT") showSignedOut();
  });

  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) showMessage("Could not restore your session. Please sign in again.", "error");
  if (sessionData?.session?.user) showSignedIn(sessionData.session.user);
  else if (new URLSearchParams(location.search).get("mode") === "recovery") showMode("new-password");
  else showMode("login");
  if (!sessionData?.session?.user && !ALLOW_PUBLIC_SIGNUP) showMessage("New account registration is paused until legal approval and secure consent recording are complete.", "info");
}
