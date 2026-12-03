//ページの読み込みチェック
const loading = () => {
    window.addEventListener("load", () => {
    //読み込み完了時の処理
    document.documentElement.setAttribute("data-status", "loaded");
    });
};

//初期実行
loading();