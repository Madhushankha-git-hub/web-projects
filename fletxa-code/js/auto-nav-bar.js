// --- GLOBAL STATE ---
// Initialize lastScrollY with a safe value (must be global for tracking direction)
let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;

// --- UTILITY FUNCTION (Throttle) ---
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => { inThrottle = false; }, limit);
            setTimeout(navController, 100);
        }
    }
}

// --- CORE LOGIC: The Navigation Controller ---
function navController() {
    const currentScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const navFix = document.getElementById("nav-container");
    /*
    if (!navFix || !navStat) {
        console.error("Missing nav-fix or nav-stat element!");
        return;
    }
   */

    // Always update lastScrollY first for direction tracking
    const scrollingDown = currentScrollY > lastScrollY;
    const scrollingUp = currentScrollY < lastScrollY;
    lastScrollY = currentScrollY; // Update state
    
    if (currentScrollY < 10 ) {
        
        document.getElementById("nav-container").style.transition = "ease-out 0.2s";
        document.getElementById("nav-container").style.background = "transparent";
    }else if (currentScrollY >= 10 && currentScrollY < 500){
        //console.log("state 1 ,show fix nav");
        document.getElementById("nav-container").style.transition = "ease-in 0.2s";
        document.getElementById("nav-container").style.background = "rgba(0,0,0,0.8)";
    }else if (currentScrollY > 500) {
        if (scrollingDown) {
            //console.log("State: 3A (Deep scroll DOWN - Should hide)");
            document.getElementById("nav-container").style.background = "rgba(0,0,0,0.8)";
            document.getElementById("nav-container").style.transition = "ease 0.3s";
            document.getElementById("nav-container").style.margin = "-100px 0 0 0";
        } else if (scrollingUp) {
            //console.log("State: 3B (Deep scroll UP - Should show)");
            document.getElementById("nav-container").style.background = "rgba(0,0,0,0.8)";
            document.getElementById("nav-container").style.transition = "ease 0.3s";
            document.getElementById("nav-container").style.margin = "0px 0 0 0";
        }
    }
}


// 5. Create the throttled handler and attach the listener
const throttledScrollHandler = throttle(navController, 100); 
window.addEventListener('scroll', throttledScrollHandler, { passive: true });


// call all function after page load
setTimeout(navController, 10);
