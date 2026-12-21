import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from "./supabase-config.js";

const $ = (id) => document.getElementById(id);
const message = $("auth-message");
const configWarning = $("config-warning");
const forms = $("auth-forms");
const signedInPanel = $("signed-in-panel");
const heading = $("auth-heading");
const subheading = $("auth-subheading");
const year = $("year");
if (year) year.textContent = String(new Date().getFullYear());

let supabase = null;
let activeMode = "login";
let recoverySession = false;

function showMessage(text, kind = "info") {
  message.textContent = text;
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
  heading.textContent = mode === "signup" ? "Create your BusinessOS account" : mode === "recovery" ? "Reset your password" : mode === "new-password" ? "Choose a new password" : "Welcome to BusinessOS";
  subheading.textContent = mode === "signup" ? "Use an email address you can verify." : mode === "recovery" ? "We’ll send a secure password reset link if the account is eligible." : mode === "new-password" ? "Choose a new password for your account." : "Sign in to your workspace.";
}
function showSignedIn(user) {
  forms.hidden = true;
  signedInPanel.hidden = false;
  $("signed-in-email").textContent = user.email || "Authenticated account";
  heading.textContent = "Welcome";
  subheading.textContent = "Your account session is active.";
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
  $("tab-signup").addEventListener("click", () => showMode("signup"));
  $("forgot-link").addEventListener("click", () => showMode("recovery"));
  $("back-to-login").addEventListener("click", () => showMode("login"));
  showMode(new URLSearchParams(location.search).get("mode") === "recovery" ? "new-password" : "login");
} else {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: "pkce"
    }
  });

  $("tab-login").addEventListener("click", () => showMode("login"));
  $("tab-signup").addEventListener("click", () => showMode("signup"));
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
}
