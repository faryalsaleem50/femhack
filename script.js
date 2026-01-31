//redirect on index.html page phle jo page redirect krna ho usko likhna 


document.addEventListener('DOMContentLoaded', function() {
  console.log("✅ DOM READY");
  
  // ✅ SUPABASE NOW AVAILABLE
  const SUPABASE_URL = "https://hrirvzyfiepivaxwhsvx.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhyaXJ2enlmaWVwaXZheHdoc3Z4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAyMTk0NTcsImV4cCI6MjA3NTc5NTQ1N30.scSsSbQVXujst-yo0i-2X50i0HFThBL04kZY9GHdBbM";
  
  const { createClient } = supabase;
  const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  
  console.log("✅ SUPABASE READY:", supabaseClient);

  function getEl(id) {
    return document.getElementById(id);
  }

  function showLogin() {
    getEl("tab-login").classList.add("active");
    getEl("tab-signup").classList.remove("active");
    getEl("login-view").style.display = "block";
    getEl("signup-view").style.display = "none";
  }

  function showSignup() {
    getEl("tab-signup").classList.add("active");
    getEl("tab-login").classList.remove("active");
    getEl("signup-view").style.display = "block";
    getEl("login-view").style.display = "none";
  }

  // Tab clicks
  getEl("tab-login").onclick = (e) => { e.preventDefault(); showLogin(); };
  getEl("tab-signup").onclick = (e) => { e.preventDefault(); showSignup(); };
  getEl("go-to-signup").onclick = (e) => { e.preventDefault(); showSignup(); };
  getEl("go-to-login").onclick = (e) => { e.preventDefault(); showLogin(); };

  function showMsg(elId, type, text) {
    const el = getEl(elId);
    if (el) {
      el.textContent = text;
      el.className = `message show ${type}`;
    }
  }

  // ✅ SIGNUP → LOGIN TAB
  getEl("signup-form").onsubmit = async (e) => {
    e.preventDefault();
    console.log("📝 SIGNUP");
    
    const email = getEl("signup-email").value.trim();
    const password = getEl("signup-password").value;
    const confirm = getEl("signup-confirm").value;
    const terms = getEl("terms").checked;
    
    if (password !== confirm || !terms || password.length < 6) {
      showMsg("signup-message", "error", "Check password/terms");
      return;
    }
    
    getEl("signup-btn").disabled = true;
    getEl("signup-btn").textContent = "Creating...";
    
    try {
      const { error } = await supabaseClient.auth.signUp({ email, password });
      
      if (error) {
        showMsg("signup-message", "error", error.message);
      } else {
        showMsg("signup-message", "success", "✅ Account created! LOGIN karo 👇");
        setTimeout(() => {
          showLogin();
          getEl("login-email").value = email;
        }, 1500);
      }
    } catch (err) {
      showMsg("signup-message", "error", "Network error");
    } finally {
      getEl("signup-btn").disabled = false;
      getEl("signup-btn").textContent = "Create account";
    }
  };

  // ✅ LOGIN → index.html
  getEl("login-form").onsubmit = async (e) => {
    e.preventDefault();
    console.log("🔐 LOGIN");
    
    const email = getEl("login-email").value.trim();
    const password = getEl("login-password").value;
    
    if (!email || !password) {
      showMsg("login-message", "error", "Fill all fields");
      return;
    }
    
    getEl("login-btn").disabled = true;
    getEl("login-btn").textContent = "Logging in...";
    
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      
      if (error) {
        showMsg("login-message", "error", error.message);
      } else {
        showMsg("login-message", "success", "✅ Redirecting to dashboard...");
        console.log("🎉 LOGIN SUCCESS!");
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1500);
      }
    } catch (err) {
      showMsg("login-message", "error", "Network error");
    } finally {
      getEl("login-btn").disabled = false;
      getEl("login-btn").textContent = "Login";
    }
  };

  console.log("✅ ALL READY! 🔥");
  


  
});