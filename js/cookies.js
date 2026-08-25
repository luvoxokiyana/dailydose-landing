// ============================================================
// 🍪 COOKIE CONSENT SYSTEM — Full Implementation
// ============================================================

const CookieManager = (function() {
    // ---- CONFIGURATION ----
    const CONFIG = {
        storageKey: 'daily_dose_cookie_consent',
        expiryDays: 365,
        cookieName: 'daily_dose_consent',
        debug: true // Set to false in production
    };

    // ---- PRIVATE STATE ----
    let consentGiven = false;
    let consentValue = null;
    let popupElement = null;
    let isInitialized = false;

    // ---- LOGGING ----
    function log(message, type = 'info') {
        if (!CONFIG.debug) return;
        const prefix = '🍪 CookieManager:';
        if (type === 'info') console.log(prefix, message);
        else if (type === 'warn') console.warn(prefix, message);
        else if (type === 'error') console.error(prefix, message);
    }

    // ---- STORAGE HELPERS ----
    function getStorageConsent() {
        try {
            return localStorage.getItem(CONFIG.storageKey);
        } catch (e) {
            log('localStorage not available', 'warn');
            return null;
        }
    }

    function setStorageConsent(value) {
        try {
            localStorage.setItem(CONFIG.storageKey, value);
            log(`Consent saved to localStorage: ${value}`);
            return true;
        } catch (e) {
            log('Failed to save to localStorage', 'error');
            return false;
        }
    }

    function getCookieConsent() {
        try {
            const cookies = document.cookie.split('; ');
            for (let cookie of cookies) {
                const [name, value] = cookie.split('=');
                if (name === CONFIG.cookieName) {
                    return decodeURIComponent(value);
                }
            }
            return null;
        } catch (e) {
            log('Failed to read cookies', 'warn');
            return null;
        }
    }

    function setCookieConsent(value) {
        try {
            const expires = new Date();
            expires.setTime(expires.getTime() + CONFIG.expiryDays * 24 * 60 * 60 * 1000);
            document.cookie = `${CONFIG.cookieName}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax; Secure`;
            log(`Consent saved to cookie: ${value}`);
            return true;
        } catch (e) {
            log('Failed to save cookie', 'error');
            return false;
        }
    }

    // ---- CONSENT CHECK ----
    function checkConsent() {
        // Check localStorage first
        const storageConsent = getStorageConsent();
        if (storageConsent) {
            consentValue = storageConsent;
            consentGiven = true;
            log(`Consent found in localStorage: ${consentValue}`);
            return consentValue;
        }

        // Fallback to cookie
        const cookieConsent = getCookieConsent();
        if (cookieConsent) {
            consentValue = cookieConsent;
            consentGiven = true;
            // Sync to localStorage if cookie exists but localStorage doesn't
            setStorageConsent(cookieConsent);
            log(`Consent found in cookie (synced to localStorage): ${consentValue}`);
            return consentValue;
        }

        // No consent found
        consentGiven = false;
        consentValue = null;
        log('No consent found — first visit');
        return null;
    }

    // ---- POPUP CONTROLS ----
    function getPopup() {
        if (!popupElement) {
            popupElement = document.getElementById('cookiePopup');
            if (!popupElement) {
                log('Cookie popup element not found!', 'error');
            }
        }
        return popupElement;
    }

    function showPopup() {
        const popup = getPopup();
        if (!popup) return false;

        // Remove any existing classes
        popup.classList.remove('hidden');
        popup.style.display = 'block';
        
        // Force reflow for animation
        void popup.offsetWidth;
        popup.classList.add('visible');
        
        log('Popup shown');
        return true;
    }

    function hidePopup() {
        const popup = getPopup();
        if (!popup) return false;

        popup.classList.remove('visible');
        popup.classList.add('hidden');
        
        // Hide after animation
        setTimeout(() => {
            popup.style.display = 'none';
        }, 400);
        
        log('Popup hidden');
        return true;
    }

    // ---- CONSENT ACTIONS ----
    function acceptConsent() {
        const value = 'accepted';
        setStorageConsent(value);
        setCookieConsent(value);
        consentValue = value;
        consentGiven = true;
        hidePopup();
        log('Consent accepted');
        
        // Trigger custom event for other scripts
        document.dispatchEvent(new CustomEvent('cookieConsent', { 
            detail: { consent: value, action: 'accept' }
        }));
        
        return true;
    }

    function declineConsent() {
        const value = 'declined';
        setStorageConsent(value);
        setCookieConsent(value);
        consentValue = value;
        consentGiven = true;
        hidePopup();
        log('Consent declined');
        
        // Trigger custom event
        document.dispatchEvent(new CustomEvent('cookieConsent', { 
            detail: { consent: value, action: 'decline' }
        }));
        
        return true;
    }

    function resetConsent() {
        try {
            localStorage.removeItem(CONFIG.storageKey);
            document.cookie = `${CONFIG.cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            consentGiven = false;
            consentValue = null;
            log('Consent reset');
            return true;
        } catch (e) {
            log('Failed to reset consent', 'error');
            return false;
        }
    }

    // ---- ANALYTICS HELPERS (optional) ----
    function loadAnalytics() {
        // Example: Load Google Analytics, Plausible, etc.
        log('Analytics loaded (example)');
        // Add your analytics code here
        // if (typeof gtag !== 'undefined') gtag('consent', 'update', { analytics_storage: 'granted' });
    }

    function disableTracking() {
        log('Analytics disabled (example)');
        // if (typeof gtag !== 'undefined') gtag('consent', 'update', { analytics_storage: 'denied' });
    }

    // ---- INITIALIZATION ----
    function init(options = {}) {
        if (isInitialized) {
            log('Already initialized');
            return;
        }

        // Merge options
        if (options.debug !== undefined) CONFIG.debug = options.debug;
        if (options.storageKey) CONFIG.storageKey = options.storageKey;
        if (options.expiryDays) CONFIG.expiryDays = options.expiryDays;

        log('Initializing...');

        // Check for existing consent
        const existingConsent = checkConsent();

        // Get popup element
        const popup = getPopup();
        if (!popup) {
            log('Popup not found — skipping', 'warn');
            isInitialized = true;
            return;
        }

        // Set up button listeners
        const acceptBtn = document.getElementById('cookieAccept');
        const declineBtn = document.getElementById('cookieDecline');

        if (acceptBtn) {
            // Remove any existing listeners (prevent duplicates)
            const newAcceptBtn = acceptBtn.cloneNode(true);
            acceptBtn.parentNode.replaceChild(newAcceptBtn, acceptBtn);
            newAcceptBtn.addEventListener('click', function(e) {
                e.preventDefault();
                acceptConsent();
            });
            log('Accept button bound');
        } else {
            log('Accept button not found', 'warn');
        }

        if (declineBtn) {
            const newDeclineBtn = declineBtn.cloneNode(true);
            declineBtn.parentNode.replaceChild(newDeclineBtn, declineBtn);
            newDeclineBtn.addEventListener('click', function(e) {
                e.preventDefault();
                declineConsent();
            });
            log('Decline button bound');
        } else {
            log('Decline button not found', 'warn');
        }

        // Handle existing consent
        if (existingConsent) {
            hidePopup();
            log(`Existing consent: ${existingConsent}`);
            
            // If accepted, load analytics
            if (existingConsent === 'accepted') {
                loadAnalytics();
            } else {
                disableTracking();
            }
        } else {
            // No consent — show popup after delay
            const delay = options.delay || 800;
            setTimeout(() => {
                showPopup();
                log(`Popup shown after ${delay}ms delay`);
            }, delay);
        }

        isInitialized = true;
        log('Initialization complete');
    }

    // ---- PUBLIC API ----
    return {
        // Core methods
        init: init,
        check: checkConsent,
        accept: acceptConsent,
        decline: declineConsent,
        reset: resetConsent,
        
        // Status
        getConsent: () => consentValue,
        hasConsent: () => consentGiven,
        isAccepted: () => consentValue === 'accepted',
        isDeclined: () => consentValue === 'declined',
        
        // Popup controls
        show: showPopup,
        hide: hidePopup,
        
        // Analytics
        loadAnalytics: loadAnalytics,
        disableTracking: disableTracking,
        
        // Config
        setDebug: (enabled) => { CONFIG.debug = enabled; },
        getConfig: () => ({ ...CONFIG })
    };

})();



// ---- EXPOSE GLOBALLY ----
window.CookieManager = CookieManager;