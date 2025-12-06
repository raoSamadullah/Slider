const slide = document.querySelectorAll('.slide');
let counter = 0;

slide.forEach((slide, index) => {
    slide.style.left = `${index * 100}%`;
});

const goprev = () => {
    counter--;
    if (counter < 0) {
        counter = slide.length - 1; // last slide pe jump
    }
    slideimage();
}

const goNext = () => {
    counter++;
    if (counter >= slide.length) {
        counter = 0; // first slide pe wapas
    }
    slideimage();
}

const slideimage = () => {
    slide.forEach((slide) => {
        slide.style.transform = `translateX(-${counter * 100}%)`;
    });
}
