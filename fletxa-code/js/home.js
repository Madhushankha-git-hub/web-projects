//=================//
// Caresoul Script //
//=================//
document.addEventListener('DOMContentLoaded', function() {
    // 1. Get all slides and set the initial index
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const slideInterval = 10000; // 1000 milliseconds = 1 second

    function showSlide(index) {
        // Remove 'active' class from all slides
        slides.forEach(slide => {
            slide.classList.remove('slide-active');
        });
    
        // Add 'active' class to the target slide (the one we want to show)
        slides[index].classList.add('slide-active');
    
    }

    function nextSlide() {
        // Increment the slide index
        currentSlide++;

        // If we've passed the last slide, loop back to the first one (index 0)
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        // Display the new current slide
        showSlide(currentSlide);
        if (currentSlide == 0) {
            document.getElementById('s-1-a-t-1').classList.add('slide-1-animated-text-1');
            document.getElementById('s-1-a-t-2').classList.add('slide-1-animated-text-2');
            document.getElementById('s-1-a-t-3').classList.add('slide-1-animated-text-3');

            document.getElementById('s-2-a-t-1').classList.remove('slide-2-animated-text-1');
        }else if (currentSlide == 1) {
            document.getElementById('s-2-a-t-1').classList.add('slide-2-animated-text-1');
            document.getElementById('s-3-a-t-1').classList.remove('slide-3-animated-text-1');
        }else if (currentSlide == 2) {
            document.getElementById('s-3-a-t-1').classList.add('slide-3-animated-text-1');
            document.getElementById('s-4-a-t-1').classList.remove('slide-4-animated-text-1');
        }else if (currentSlide == 3) {
            document.getElementById('s-4-a-t-1').classList.add('slide-4-animated-text-1');
            document.getElementById('s-1-a-t-1').classList.remove('slide-1-animated-text-1');
            document.getElementById('s-1-a-t-2').classList.remove('slide-1-animated-text-2');
            document.getElementById('s-1-a-t-3').classList.remove('slide-1-animated-text-3');
        }

        if (currentSlide == (slides.length)-1) {
            //document.getElementById('an-1').classList.remove('type-animation');
            //document.getElementById('an-2').classList.remove('shring-animation');
        }
        //console.log(currentSlide);
        if (currentSlide == 0) {
            console.log('hey');
            //document.getElementById('an-1').classList.add('type-animation');
            //document.getElementById('an-2').classList.add('shring-animation');
        }
    
    }
    function activeAnimate(){
        //document.getElementById('an-1').classList.add('type-animation');
        //document.getElementById('an-2').classList.add('shring-animation');
    }
    // Set the interval to call the nextSlide function every 1000ms (1 second)
    setInterval(nextSlide, slideInterval);

    // Initialize the slider by showing the first slide immediately
    showSlide(currentSlide);

    //=====================================//
    // loading page after fully load    //
    //=====================================//
    // 1. Get the image element by its ID
    /*const body = document.getElementById('body');

    if (body) {
        document.getElementById('loading-animation').style.background = 'transparent';
    } else {
        
    }*/
});


