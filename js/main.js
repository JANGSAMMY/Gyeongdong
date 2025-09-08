
const mainBanner1 = () => {
    const $bannerli = getAll('#mainVisual .mainBanner li');
    const $prev = get('#mainVisual .prev');
    const $next = get('#mainVisual .next');

    let current = 0, 
        old = 0, 
        size = 100, 
        totalImage = $bannerli.length,
        timer = null,
        interval = 5000;

    $next.addEventListener('click', (e) => {
        current++;
        if (current > totalImage - 1) current = 0;
        banner();
    });
    $prev.addEventListener('click', (e) => {
        current--;
        if (current < 0) current = totalImage - 1;
        banner();
    });

    const banner = () => {
     
        $bannerli[current].style.left = `0px`;
        $bannerli[current].style.zIndex = 10;
        $bannerli[current].classList.add('on');
     
        $bannerli[old].style.left = `-${size}%`;
        $bannerli[old].classList.remove('on');
        $bannerli[old].style.zIndex = 1;

        lastBanner(old);
        old = current; 
    };

    const lastBanner = (z) => {
        setTimeout(() => {
        
            $bannerli[z].style.left = `${size}%`;
        }, 400); 
    };
};
const mainBanner = () => {
    const $bannerli = getAll('#mainVisual .mainBanner li');
    const $prev = get('#mainVisual .prev');
    const $next = get('#mainVisual .next');

    let current = 0, 
        old = 0,
        size = 100,
        totalImage = $bannerli.length,
        timer = null,
        interval = 5000;

    $next.addEventListener('click', (e) => {
        current++;
        if (current > totalImage - 1) current = 0;
        banner('next');
    });
    $prev.addEventListener('click', (e) => {
        current--;
        if (current < 0) current = totalImage - 1;
        banner('prev');
    });


    const banner = (txt) => {
        const num = txt === 'next' ? size : -size;
        $bannerli[current].style.transition = '0s';
        $bannerli[current].style.left = `${num}%`;
        setTimeout(() => {
            $bannerli[current].style.transition = '0.4s';
            $bannerli[current].style.left = `0px`;
            $bannerli[current].style.zIndex = 10;
            $bannerli[current].classList.add('on');

            $bannerli[old].style.left = `${num * -1}%`;
            $bannerli[old].classList.remove('on');
            $bannerli[old].style.zIndex = 1;

            old = current; 
        }, 20);
    };

    const lastBanner = (z) => {};
};

const eventBanner = () => {};
const sectionPage1 = () => {
    const $visual = get('#visual');
    const $con1 = get('.main .con1');
    const $con2 = get('.main .con2');
    const $con3 = get('.main .con3');
    const $con4 = get('.main .con4');
    const $menulis = getAll('.menu li');
 

    $menulis[0].addEventListener('click', (e) => {
        ty = $visual.offsetTop;
        window.scrollTo({ top: ty, behavior: 'smooth' });
    });
    $menulis[1].addEventListener('click', (e) => {
        ty = $con1.offsetTop;
        window.scrollTo({ top: ty, behavior: 'smooth' });
    });
    $menulis[2].addEventListener('click', (e) => {
        ty = $con2.offsetTop;
        window.scrollTo({ top: ty, behavior: 'smooth' });
    });
    $menulis[3].addEventListener('click', (e) => {
        ty = $con3.offsetTop;
        window.scrollTo({ top: ty, behavior: 'smooth' });
    });
    $menulis[4].addEventListener('click', (e) => {
        ty = $con4.offsetTop;
        window.scrollTo({ top: ty, behavior: 'smooth' });
    });
};
const sectionPage = () => {
    const $visual = get('#mainvisual');
    const $cons = getAll('.main .con');

    console.log($cons[0].offsetTop);
    const posY = [];
    posY.push($visual.offsetTop);
    $cons.forEach((item) => {
        posY.push(item.offsetTop);
    });
    console.log(posY);
    const $menulis = getAll('.menu li');
    $menulis.forEach((itemLi, idx) => {
        itemLi.addEventListener('click', (e) => {
            window.scrollTo({ top: posY[idx], behavior: 'smooth' });
            $menulis.forEach((item, idex) => {
                item.classList.remoe('on');
            });
            itemLi.classList.add('on');
        });
    });
};
const menuBar = () => {
    const $menu = get('.menu');
    const $visual = get('#mainVisual');
    const $cons = getAll('.main .con');
    const posY = [];
    posY.push($visual.offsetTop);
    $cons.forEach((item) => {
        posY.push(item.offsetTop);
    });
    posY[posY.length - 1] = posY[posY.length - 1] - 300;
    let ty = 0;
    const $menulis = getAll('.menu li');
    $menulis.forEach((itemLi, idx) => {
        itemLi.addEventListener('click', (e) => {
            window.scrollTo({ top: posY[idx], behavior: 'smooth' });
        
        });
    });
    window.addEventListener('scroll', (e) => {
        ty = window.scrollY;
        for (let i = 0; i < $menulis.length; i++) {
            if (ty >= posY[i]) {
                $menulis.forEach((item) => item.classList.remove('on'));
                $menulis[i].classList.add('on');
            }
        }

        if (ty > 400) {
            $menu.classList.add('on');
        } else {
            $menu.classList.remove('on');
        }
    });
};

const mainInit = () => {
    mainBanner();
    eventBanner();
    menuBar();
   
};

(() => {
    mainInit();
})();
