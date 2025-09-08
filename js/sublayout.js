const subNavi = () => {};
const subVisual = () => {};
const subcomInit = () => {
    const getPage = (page, tag) => {
        fetch(page)
            .then((res) => res.text())
            .then((res) => {
                get(tag).innerHTML = res;
                subNavi();
                subVisual();
            });
    };
    getPage('page/subvisual.html', '#subVisual');
    getPage('page/subcontent.html', '#subContent');
};

(() => {
    subcomInit();
})();
