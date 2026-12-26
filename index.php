<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8" />
<title>Блочная вёрстка</title>
<link rel="stylesheet" href="/css/styles.css">
<! эти стили styles2.css нужны для модального окна>
<link rel="stylesheet" href="/css/styles2.css">
<link rel="stylesheet" href="/css/image.css">
<link rel="stylesheet" href="/css/menu.css">
<link rel="stylesheet" href="/css/scroll_pic.css">
<script src="js/jquery-3.6.0.min.js"></script>

</head>
<body>
<div id="container">
    <div id="header1">
       <h2>Arattsev A.</h2>
       <p class="b" id="B5">Аратцев А.</p>
    </div>

    <div id="navigation">
       <ul class="menu-main">    
         <li><a href="AAE_TREE/index.html">Семейное дерево</a><li>
         <li> <a href="#win1" class="button button-green">Лена</a><li>
         <li><a href="lena.php" class="button button-red">Лена next</a><li>
         <li><a href="test.php" class="button button-red">Еще</a><li>
       </ul>
    </div>

	 
    <div id="sidebar">
      <h2>Левая панель</h2>
      <body><p><a href="AAE_TREE/index.html">Семейное дерево</a></p></body>
      <body><p><a href="#win2" class="button button-red">Модальное окно</a></p></body>
      <div class="lena4-image pull-right">
         <img src="image/4.JPG" alt="Lena" />
         <p>     Lena </p>
      </div>
    </div>

    <! правое окошко сайта >
    <div id="content">
      <h2>Energy =  m*c<sup>2</sup>, Water: H<sub>2</sub>O, <em>10<sup>2</sup> = 100</em></h2>
        <div class="box">
          <h2>Лена! Лена!</h2>
          <img src="image/lena15.JPG" "class="cover">
          <img src="image/1.JPG" class="cover">
          <img src="image/2.JPG" class="cover">
          <img src="image/3.JPG" class="cover">
          <img src="image/15.JPG" class="cover">
          <img src="image/4.jpg" class="cover">
        </div>
       </div>
	 
     <div id="clear"></div>

</div>			       
<! низ сайта>
<div id="footer">
    <h2>Лена</h2>
       <div id="scroller_container" onmousemove="_scroller.stop();" onmouseout="_scroller.timer(_scroller.direct);">
         <div>
            <a href="#1" onclick="return!1"><img src="image/1.JPG" alt=""></a>
            <a href="#2" onclick="return!1"><img src="image/1.jpg" alt=""></a>
            <a href="#3" onclick="return!1"><img src="image/2.JPG" alt=""></a>
            <a href="#4" onclick="return!1"><img src="image/2.jpg" alt=""></a>
            <a href="#5" onclick="return!1"><img src="image/3.JPG" alt=""></a>
            <a href="#6" onclick="return!1"><img src="image/3.jpg" alt=""></a>
            <a href="#7" onclick="return!1"><img src="image/4.JPG" alt=""></a>
            <a href="#8" onclick="return!1"><img src="image/4.jpg" alt=""></a>
            <a href="#9" onclick="return!1"><img src="image/5.JPG" alt=""></a>
            <a href="#10" onclick="return!1"><img src="image/5.jpg" alt=""></a>
            <a href="#11" onclick="return!1"><img src="image/6.JPG" alt=""></a>
            <a href="#12" onclick="return!1"><img src="image/7.JPG" alt=""></a>
            <a href="#13" onclick="return!1"><img src="image/8.png" alt=""></a>
            <a href="#14" onclick="return!1"><img src="image/9.JPG" alt=""></a>
            <a href="#15" onclick="return!1"><img src="image/10.JPG" alt=""></a>
            <a href="#16" onclick="return!1"><img src="image/11.JPG" alt=""></a>
            <a href="#17" onclick="return!1"><img src="image/12.JPG" alt=""></a>
            <a href="#18" onclick="return!1"><img src="image/13.JPG" alt=""></a>
            <a href="#19" onclick="return!1"><img src="image/14.JPG" alt=""></a>
            <a href="#20" onclick="return!1"><img src="image/15.JPG" alt=""></a> 
            <a href="#21" onclick="return!1"><img src="image/16.jpg" alt=""></a>
            <a href="#22" onclick="return!1"><img src="image/17.jpg" alt=""></a>
            <a href="#23" onclick="return!1"><img src="image/18.png" alt=""></a>
         </div>
    </div>
</div>


<input type="file" id="files" name="files[]" multiple>
<output id="list"></output>



<! script выделение текста цветом и стилем при нажатии на него. begin>
<script
src="/js/myjs2.js">
</script>
<! script выделение текста цветом и стилем при нажатии на него. end>

<! script прокрутка картинок. begin>
<script src="/js/scroll_pic.js"></script>
<! script прокрутка картинок. end>

<! script Как сделать предпросмотр картинки перед загрузкой на сервер на Javascript. begin>
<script src="/js/pic.js"></script>
<!script  Как сделать предпросмотр картинки перед загрузкой на сервер на Javascript. end>

<!-- Модальное окно №1 -->
    <a href="#x" class="overlay" id="win1"></a>
    <div class="popup">
       <img class="is-image" src="image/5.JPG" class="cover"> 
    <a class="close" title="Закрыть" href="#close"></a>
    </div>

<!-- Модальное окно №2 -->
   <a href="#x" class="overlay" id="win2"></a>
   <div class="popup">
      <img class="is-image" src="image/12.JPG" class="cover"> 
    <a class="close"title="Закрыть" href="#close"></a>
    </div>

<!-- new -->

<div class="zoom-wrapper">
        <img src="image/1.JPG" alt="123">
</div>


</html>
