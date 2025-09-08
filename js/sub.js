import data from './data.js';


const subVisual = () => {};


const subTab = () => {};


const sub1 = () => {};


const subInit = () => {
    subVisual();

    if (location.pathname.split('/').pop() === 'sub1.html') {
        sub1();
    }
};

(() => {
    subInit();
})();
