//"use strict";
//var x=0, y=0;

//var jtop=0;	// РїСЂРё РѕС‚РєСЂС‹С‚РёРё РЅРѕРІРѕРіРѕ РѕРєРЅР° СЃС‚Р°СЂРѕРµ Р·Р°РєСЂС‹С‚СЊ
//var jto=0;	// РѕР±СЂР°Р±РѕС‚С‡РёРє TimeOut
//var NS=(document.layers || !document.all);

var MainUrl=document.location.href;

// todo querySelector Рё querySelectorAll
// console.log(JSON.stringify(user))
// console.table(users):
/*
 $(function() {
 // Do something with DOM-Ready
 });
 $('.FlatPlans-itemMenu:nth-of-type('+(i+1)+') .FlatPlans-link').addClass('FlatPlans-link--active');
 $('.FlatRooms-menu li a').removeClass('FlatRooms-link--active');
 $('li.FlatPlans-itemMenu').show();
 $('li.FlatPlans-itemMenu').hide();
 $('li.FlatPlans-itemMenu[data-rooms="'+i+'"]').show();
 $('.FlatPlans-itemMenu[data-rooms="'+i+'"] .FlatPlans-link')[0].classList.add('FlatPlans-link--active');
 el=$('.my-selector', el); // РїРѕРёСЃРє РѕС‚РЅРѕСЃРёС‚РµР»СЊРЅРѕ РґСЂСѓРіРѕРіРѕ СЌР»РµРјРµРЅС‚Р°
 $('.my-selector').forEach(function(element) { element.remove(); }); // СѓРґР°Р»РµРЅРёРµ СЌР»РµРјРµРЅС‚РѕРІ
 for(let node of $('.xyz')) { node.insertAdjacentHTML('beforeend', '<xyz />'); } // РІСЃРµРј СЌР»РµРјРµРЅС‚Р°Рј РґРѕР±Р°РІРёС‚СЊ РІ РєРѕРЅРµС†
 $("input[name=radius]").forEach(function(el) { el.addEventListener('change', function() { var radius = parseFloat(this.value); place.setRadius(radius); }); });
 $('.my-selector').forEach(function(element) { element.style.color = 'red'; });

 div = $('<div><span class="yeah"></span></div>');
 cells = $('<td>foo</td><td>bar</td>', 'tr');
 [0].animate({ opacity: [0.5, 1],
 transform: ['scale(0.5)', 'scale(1)'],
 }, {
 direction: 'alternate',
 duration: 500,
 iterations: Infinity,
 });

if (typeof Array.prototype.forEach != "function") { Р‘РѕР»СЊР±Р° СЃ IE Рё СЃР°С„Р°СЂРё
    Array.prototype.forEach = function(callback) {
        for (var i = 0; i < this.length; i++) {
            callback.apply(this, [this[i], i, this]);
        }
    };
}
*/
if (window.NodeList && !NodeList.prototype.forEach) {
    NodeList.prototype.forEach = Array.prototype.forEach;
}

if (window.HTMLCollection && !HTMLCollection.prototype.forEach) {
    HTMLCollection.prototype.forEach = Array.prototype.forEach;
}

var $ = function (d, e, c, f, g) {
    c = function (a, b) {
        return new f(a, b)
    };
    f = function (a, b) {
        e.push.apply(this, a ? a.nodeType || a == window ? [a] : "" + a === a ? /</.test(a) ? ((g = d.createElement(b || "q")).innerHTML = a, g.children) : (b && c(b)[0] || d).querySelectorAll(a) : /f/.test(typeof a) ? /c/.test(d.readyState) ? a() : d.addEventListener("DOMContentLoaded", a) : a : e)
    };
    c.fn = f.prototype = e;
    c.one = function (a, b) {
        return c(a, b)[0] || null
    };
    c.fn = f.prototype = e;
    c.fn.addClass = function( className ) {
        this.forEach( function( item ) {
            var classList = item.classList;
            classList.add.apply( classList, className.split( /\s/ ) );
        });
        return this;
    };
    c.fn.removeClass = function( className ) {
        this.forEach( function( item ) {
            var classList = item.classList;
            classList.remove.apply( classList, className.split( /\s/ ) );
        });
        return this;
    };
    c.fn.hasClass = function( className ) {
        if (this[0].classList) {
            return this[0].classList.contains(className);
        } else {
            return new RegExp('(^| )' + className + '( |$)', 'gi').test(el.className);
        }
    };

    c.fn.show = function( className ) {
        this.forEach( function( item ) {
            item.classList.remove('hide');
        });
        return this;
    };
    c.fn.hide = function( className ) {
        this.forEach( function( item ) {
            item.classList.add('hide');
        });
        return this;
    };
    c.fn.one = function (a, b) {
        return c(a, b)[0] || null
    };
    c.fn.attr = function(a, b){
        if(typeof b === "undefined" && typeof this[0]!=="undefined") {
            return this[0].getAttribute(a);
        } else {
            this.forEach(function (item) {
                item.setAttribute(a, b);
            });
        }
        return this;
    };
    c.fn.hasAttr = function (a){
        return typeof this[0].getAttribute(a) !== "undefined";

    };
    c.fn.empty = function() {
        this.forEach( function( item ) {
            item.innerHTML = '';
        });
        return this;
    };
    c.fn.removeAttr = function(a) {
        this.forEach( function( item ) {
            if(typeof item.removeAttribute === "function") {
                item.removeAttribute(a);
            }
        });
        return this;
    };
    c.fn.html = function(a) {
        if (this[0]) {
            if (typeof a !== "undefined") {
                this.forEach(function (item) {
                    item.innerHTML = a;
                });
            } else{
                return this[0].innerHTML || "";
            }
        }
        return this;
    };
    c.fn.find = function(a) {
        if (this[0] && typeof a !== "undefined") {
            return $(this[0].querySelectorAll(a) || {});
        }else{
            console.warn('РќРµС‚ ',this[0],a);
        }
    };
    c.fn.append = function(a) {
        this.forEach( function( item ) {
            item.innerHTML = item.innerHTML+a;
        });
        return this;
    };
    c.fn.val = function (a) {
        if (typeof a !== "undefined") {
            this.forEach(function (item) {
                item.setAttribute("value", a);
            });
        } else {
            return this[0].getAttribute("value");
        }
        return this;
    };

    c.fn.switchClass = function(a, b) {
        var cl;
        this.forEach(function (item) {
            cl = item.classList;
            if(item.classList.contains(a)){
                item.classList.remove(a); item.classList.add(b);
            } else if(item.classList.contains(b)){
                item.classList.remove(b); item.classList.add(a);
            } else {item.classList.add(a);}
        });
        return this;
    };
    return c
}(document, []);

// https://habrahabr.ru/post/273751/
// https://github.com/finom/balalaika

var f_reload=0; // РїРѕСЃР»Рµ Р·Р°РєСЂС‹С‚РёСЏ РјРѕРґР°Р»СЊРЅРѕРіРѕ РѕРєРЅР° РїРµСЂРµРіСЂСѓР·РёС‚СЊ РѕСЃРЅРѕРІРЅРѕРµ
function getObj(o){return document.getElementById(o);}

function getElementsByClass(searchClass,node,tag){
var classElements=[];
if( node == null ) node=document;
else if(typeof(node)!="object")node=document.getElementById(node); if(!node)return [];
if( tag == null ) tag='*';
var els=node.getElementsByTagName(tag);
var elsLen=els.length;
for (var i=0, j=0; i < elsLen; i++) {
    var pattern=new RegExp("(^|\\s)"+searchClass.replace('-','\-')+"(\\s|$)"); // РїСЂРё РІС‹РЅРѕСЃРµ РЅР°СЂСѓР¶Сѓ С‚РµСЂСЏРµС‚ РєР°Р¶РґС‹Р№ РІС‚РѕСЂРѕР№ СЌР»РµРјРµРЅС‚
    if( pattern.test(els[i].className) ) {
        classElements[j]=els[i];
        j++;
    }
}
return classElements;
}

function getSubmit(node) {
    var els=node.getElementsByTagName('INPUT');
    var elsLen=els.length;
    for(var i=0; i < elsLen; i++){if(els[i].type=='submit')return els[i];}
    return null;
}

function getText(o)
{
if(typeof(o)!="object")o=document.getElementById(o);
if(!o)return '';
if(o.tagName=='SELECT') return (o.selectedIndex>=0?o.options[o.selectedIndex].text:'');
if (o.nodeType == 3 || o.nodeType == 4) { return o.data; }
var i; var returnValue = [];
for (i = 0; i < o.childNodes.length; i++) { if(o.childNodes[i].tagName=='BR') returnValue.push("\r\n"); else returnValue.push(getText(o.childNodes[i])); }
return returnValue.join('');
/*
     if(to.innerText)return to.innerText;
     if(to.nodeValue)return to.nodeValue;
     if(to.outerText)return to.outerText;
     if(!document.all&&to.textContent)return to.textContent;
     if(to.text)return to.text;
     if(to.innerHTML){t=to.innerHTML.replace(/<br[^>]*>/gm,"\r\n"); t=t.replace(/<[^>]*>/gm,""); t=t.replace(/&lt;/gm,"<").replace(/&gt;/gm,">").replace(/&nbsp;/gm," "); return t;}
*/
}

function getValue(o,def){
    if(typeof(o)!="object")o=document.getElementById(o);
    if(def==undefined)def=0;
    if(!o)return def;
    if(o.length&&!o.tagName){
        var rl = o.length;
        if(rl == undefined) return (o.checked ? o.value : def);
        for(var i = 0; i < rl; i++) if(o[i].checked) return o[i].value;
        return def;
    }else if(o.tagName=='SELECT') return (o.selectedIndex>=0?o.options[o.selectedIndex].value:def);
    else if((o.tagName=='INPUT')&& ((o.type=='checkbox')||(o.type=='radio')))return (o.checked?o.value:def);
    else return o.value; // INPUT || TEXTAREA
}

function setSelect(obj,val){
    for(var i=0;i<obj.options.length;i++)
        if(obj.options[i].value==val){obj.options[i].selected=true;break;}
}

function isParent(o, cl, nodeName){
    do {
        if ((!cl || o.classList && o.classList.contains(cl))&&
            (!nodeName || o.nodeName===nodeName)){console.log('isParent',o); return true;}
        o=o.parentNode;
    }while(o);
    return false;
}

function isVisible(o,glob){
    if(o==null)return false;
    if(typeof(o)!="object")o=document.getElementById(o);
    if(o) {
        var c;
        do {
            if (o.classList && o.classList.contains('hide'))return false;
            if (o.style) {
                c = window.getComputedStyle(o, null).display;
                if ((c.indexOf("block") == -1) && (c.indexOf("inline") == -1) && (c.indexOf("table") == -1) && (c != ""))return false;
            }
            o = o.parentNode;
        } while (glob && o);
    }
    return true;
}

function inViewport(o) {
    var b = o.getBoundingClientRect(), c;
    return (b.width > 0 && b.height > 0 &&
        b.left+b.width > 0 && b.right-b.width < window.outerWidth &&
        b.top+b.height > 0 && b.bottom-b.width < window.outerHeight &&
        (c = window.getComputedStyle(o)) &&
        c.getPropertyValue('visibility') === 'visible' &&
        c.getPropertyValue('opacity') !== 'none');
}

mTimer = null;
mMenu= null;
function mclick(a){
    if(mTimer) {window.clearTimeout(mTimer); mTimer=null;}
    var o=document.getElementById(a);
    //o.style.display=(isVisible(o)?"none":"block");
    var cl='hide';
    if(o.classList.contains(cl) )removeClass(o, cl);
    else addClass(o, cl);
}
var mTimer, mMenu;
function mOver(a){
    if(mTimer) {window.clearTimeout(mTimer); mTimer=null;}
    mMenu=a;
    mTimer=window.setTimeout('mShow()',700);
    }
function mOut(a){
    if(mTimer) {window.clearTimeout(mTimer); mTimer=null;}
    }
function mShow(){
    if(mTimer) {window.clearTimeout(mTimer); mTimer=null;}
    c=document.getElementById(mMenu);
    if(!((c.style.display=="block")||(c.style.display==""))) c.style.display="block";
    }

function Show(pref,a,a1,a2){
for(var i=a1;i<=a2;i++)document.getElementById(pref+i).style.display='none';
document.getElementById(pref+a).style.display="block";}

function InWin(e){
var a=e;
if(a.href){
    a=a.href;
}else{
  e = e || window.event;
  a=e.target || e.srcElement;
  if(a.href) a=a.href;
  else if(a.parentNode.href) a=a.parentNode.href;
}
jtop=window.open(a,'РџСЂРёРјРµСЂ', 'height=768,width=1024,location=no,toolbar=no,directories=no,menubar=no,status=yes,scrollbars=1,resizable=yes');
jtop.focus();
jtop.name='example';
if(e && e.stopPropagation){e.stopPropagation();e.preventDefault();}       // РґР»СЏ DOM-СЃРѕРІРјРµСЃС‚РёРјС‹С… Р±СЂР°СѓР·РµСЂРѕРІ
else if(window.event)window.event.cancelBubble=true; //РґР»СЏ IE
return false;
}

/**
 * @return {boolean}
 */
function IsMail(m){
    var mail=(m.value?m.value:m);
    if(!m.required && (mail=="") ) {m.setCustomValidity(""); return true;}
    console.log(mail);
    if((mail=="")||(mail.indexOf(".") == -1)||(mail.indexOf(",")>=0)||(mail.indexOf(";")>=0)) {m.setCustomValidity("РќРµРІРµСЂРЅС‹Р№ С„РѕСЂРјР°С‚ E-mail"); return false;}
    var dog = mail.indexOf("@");
    if (dog == -1) {m.setCustomValidity("РќРµРІРµСЂРЅС‹Р№ С„РѕСЂРјР°С‚ E-mail"); return false;}
    if ((dog < 1) || (dog > mail.length - 5)) {m.setCustomValidity("РќРµРІРµСЂРЅС‹Р№ С„РѕСЂРјР°С‚ E-mail"); return false;}
    if ((mail.charAt(dog - 1) == '.') || (mail.charAt(dog + 1) == '.')) {m.setCustomValidity("РќРµРІРµСЂРЅС‹Р№ С„РѕСЂРјР°С‚ E-mail"); return false;}
    // /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
    m.setCustomValidity("");
    return true;
}

var old_key='';
function ShowForKeyWords(key){
    key=key.toLowerCase();
    //if(MainUrl){history.go(0);return true;}
    if(old_key){old_key.style.fontWeight='';old_key.style.fontVariant=''; old_key='';}
    hide('r336x280');
    var node=getObj('fly');
    var links=node.getElementsByTagName('A');
    for(var i=0; i<links.length; i++){	// Р¦РёРєР» РїРѕ РІСЃРµРј СЃСЃС‹Р»РєР°Рј
        var link=links[i];
        if(link.hash.length>1){
            var str=getText(link).toLowerCase();
            if(str==key){old_key=link; link.style.fontWeight='bold';link.style.fontVariant='small-caps';}
        }
    }
    node=getObj('blocka');
    links=node.getElementsByTagName('A');
    for(i=0; i<links.length; i++){	// Р¦РёРєР» РїРѕ РІСЃРµРј СЃСЃС‹Р»РєР°Рј
        link=links[i];
        if((key=='') || (link.title.toLowerCase().indexOf(key)>=0))removeClass(link,'hide');
        else addClass(link,'hide');
    }
    window.location.hash=key;
    return false;
}

function WaitWind(){
    if(!getObj('wait')){
        var o=document.createElement('div');
        o.setAttribute('id','wait');
        addEvent(o, 'click', function(){show(getObj("wait").childNodes[0])});
        o.setAttribute('class','wait hide');
        document.body.appendChild(o);
        o.innerHTML=
            '<div class="block-with-round-corners dialod_send_msg" style="display:none; top:50%; margin-top:-50px;">'+
            '<div class="center mt16">'+
            '<h3>Р�РґРµС‚ РѕР±СЂР°Р±РѕС‚РєР° Р’Р°С€РµРіРѕ Р·Р°РїСЂРѕСЃР°...</h3>'+
            '<img src="/pic/loading.gif">'+
            '</div>'+
            '</div>';
    }
    show('wait');
}
/**
 * @param obj
 * @param url
 * @param defMessage
 * @param post - РїРѕСЃС‚ Р·Р°РїСЂРѕСЃ РёР»Рё 'chat' РґР»СЏ РѕС‚РѕР±СЂР°Р¶РµРЅРёСЏ РїСЂРѕРјРµР¶СѓС‚РѕС‡РЅС‹С… СЂРµР·СѓР»СЊС‚Р°С‚РѕРІ РѕС‚РІРµС‚Р° СЃРµСЂРІРµСЂР°
 * @param callback
 * @param header
 * @returns {boolean}
 */
function ajaxLoad(obj,url,defMessage,post,callback,header){ // РёСЃРїРѕР»СЊР·СѓСЋ o,e РµСЃР»Рё РѕРЅРё РѕРїСЂРµРґРµР»РµРЅС‹:
    var ajaxObj, t=30;
    if(typeof(obj)!="object"&&obj)obj=document.getElementById(obj);

    if(defMessage&&defMessage!=null&&obj)updateObj(obj,defMessage+' <img src="/pic/loading.gif">');
    if(window.XMLHttpRequest){
      ajaxObj = new XMLHttpRequest();
    } else if(window.ActiveXObject){
      ajaxObj = new ActiveXObject("Microsoft.XMLHTTP");
    } else {
      return false;
    }
    if(url.indexOf('TimeOut=')>0){
        var re1=new RegExp('TimeOut=(\\d*)'); var t1=re1.exec(url); if(t1!=null)t=Math.max(5,parseInt(t1[1]));
        url=url.replace(/TimeOut=\d*/,"").replace(/\&\&/,"\&").replace(/\?\&/,"\?").replace(/[\?\&]$/,"");
    }
    //url=url+(url.indexOf('?')>=0?'&':'?')+'api';
    ajaxObj.open ((post?'POST':'GET'), url);
    if(ajaxObj.setRequestHeader) {
        if (header) {
            if(typeof header === 'string') {
                ajaxObj.setRequestHeader(header);
            }else{
                for (var v in header) ajaxObj.setRequestHeader(v);
            }
        } else {
            if (post && typeof post === 'string') {
                if (post == 'chat') {
                    ajaxObj.chat = true;
                    post = '';
                } else ajaxObj.setRequestHeader("Content-Type", "application/x-www-form-urlencoded; charset=utf-8;");
            }
            ajaxObj.setRequestHeader("X-Requested-With", "XMLHttpRequest"); // РЅРµРґРѕРїСѓСЃС‚РёРјРѕ РґР»СЏ РєСЂРѕСЃ-РґРѕРјРµРЅР°
        }
    }
    if(obj) {
        var onsuccess = obj.onsuccess || obj.getAttribute('data-onsuccess');
        if (onsuccess) ajaxObj.onsuccess = onsuccess;

        var target = obj.getAttribute('target');
        if (target && typeof target === "object") {
            ajaxObj.this = obj.target;
        } else if (obj) {
            ajaxObj.this = obj;
        } else if (typeof window.event != 'undefined') {
            ajaxObj.this = getEventTarget(window.event);
        }

        if(obj.classList&&obj.classList.contains('modal'))obj='';

        console.log('ajaxLoad: url=',url, ', obj=',obj,' this=', ajaxObj.this, ', onsuccess=', ajaxObj.onsuccess);
        if(!obj||!obj.classList||!obj.classList.contains('noWait'))WaitWind();
    }else{
        console.log('ajaxLoad: url=',url);
        WaitWind();
    }
    //if('trace' in console)console.trace();

    /*if(header&&ajaxObj.setRequestHeader){
        ajaxObj.setRequestHeader(header);
    }*/
    ajaxObj.onreadystatechange = ajaxCallBack(obj,ajaxObj,(callback?callback:null));
    ajaxObj.timeout = t*1000; // Set timeout to 30 seconds (30 000 milliseconds)
    //ajaxObj.ontimeout = (function (obj) { hide('wait'); updateObj(obj,'РќРµ РїРѕР»СѓС‡РµРЅ РѕС‚РІРµС‚ РѕС‚ СЃРµСЂРІРµСЂР°!'); })(obj);
    //ajaxObj.onerror = (function (obj) { hide('wait');  updateObj(obj,'РћС€РёР±РєР° РѕС‚РїСЂР°РІРєРё Р·Р°РїСЂРѕСЃР° РЅР° СЃРµСЂРІРµСЂ!'); })(obj);
    //ajaxObj.ontimeout = function () { hide('wait'); };
    //WaitWind();
    ajaxObj.oldreadyState=0;
    ajaxObj.onload = ajaxCallBack(obj,ajaxObj,(callback?callback:null));
    ajaxObj.ontimeout = function () { alert("РћС‚ СЃРµСЂРІРµСЂР° РЅРµ РїРѕР»СѓС‡РµРЅ РѕС‚РІРµС‚! РџСЂРѕРІРµСЂСЊС‚Рµ СЃРѕРµРґРёРЅРµРЅРёРµ СЃ РёРЅС‚РµСЂРЅРµС‚РѕРј Рё РїРѕРІС‚РѕСЂРёС‚Рµ Р·Р°РїСЂРѕСЃ!"); hide('wait');};

    ajaxObj.send(post);
    //if(obj.getAttribute('data-main')=='main')UpdateUrl(MainUrl=url);
    return false;
}

if(typeof window.addEventListener === "function"){
    setTimeout( function() {
        try{
            window.addEventListener("popstate", function(e) {
                var url=e.location || document.location;
                //if(oldUrl.pathname==MainUrl.pathname && oldUrl.hash.substring(1,1)!='/'){/*alert(oldUrl.pathname+'|'+MainUrl.pathname+'|'+oldUrl.hash);*/return;}
                //console.log('LoadMainUrl(',MainUrl.href,')');
                url=url.href;
                console.warn('Р�Р·РјРµРЅРёР»СЃСЏ url:',MainUrl, url);
                if(getUrl(MainUrl)!=getUrl(url)){
                    console.log('Р�Р·РјРµРЅРёР»СЃСЏ url, Р·Р°РіСЂСѓР¶Р°СЋ СЃС‚СЂР°РЅРёС†Сѓ: ', MainUrl, url);
                    LoadMainUrl(url);
                }
            }, false);
        }catch(e){console.warn('popstate',e);}
    }, 900 );
}

/**
 * @return {string}
 */
function ShortUrl(url){
    if(typeof url.substring === "undefined"){
        return document.location.pathname;
    }
    if(url.substring(0,1)=='?') {
        return document.location.pathname + url;
    }
    var d=document.location,e=d.protocol+'//'+d.hostname;
    var i=url.indexOf(e), j=url.indexOf('?');
    if(i>-1&&(j==-1||i<j))url=url.substring(i+e.length);
    if(url.substring(0,1)!='/'){console.error("РћС€РёР±РєР° РІ url=",url,i,j,e);return '';}
    return url;
}

function LoadMainUrl(url,AddHistory){
    MainUrl=url;
    //console.log('LoadMainUrl',url);
    url=ShortUrl(url);
    //console.log('LoadMainUrl1',url);
    var i=url.indexOf('#');
    if(i>0)url=url.substring(0,i)+(url.indexOf('?')>=0?'&':'?')+'ajax=main'+url.substring(i);
    else url=url+(url.indexOf('?')>=0?'&':'?')+'ajax=main';
    //console.log('LoadMainUrl2',url);
    ajaxLoad('main',url,'Р—Р°РіСЂСѓР·РєР°...');
    if(AddHistory)UpdateUrl(MainUrl);
}

function UpdateUrl(url){
    //history.pushState(null, null, MainUrl);
    console.log('UpdateUrl:',url);
    url=ShortUrl(url);
    if(history.pushState)history.pushState(null, null, url);
    else window.location.hash='#'+url;
}

function _GET(p) {
    var $_GET = {};
    var __GET = window.location.search.substring(1).split("&");
    for(var i=0; i<__GET.length; i++) {
        var getVar = __GET[i].split("=");
        $_GET[getVar[0]] = typeof(getVar[1])=="undefined" ? "" : decodeURIComponent(getVar[1]);

    }
    if(p){
        return (p in $_GET)? $_GET[p] : '';
    }
    return $_GET;
}

function perpage(t,obj,api){	// РІС‹Р·С‹РІР°РµС‚СЃСЏ РёР· kdg_bar
    var url=document.location.href; if(url.indexOf('#')>=0)url=url.substr(0,url.indexOf('#'));
    if(url.indexOf('?')>=0)url=url.replace(/[\&\?]perpage=(\w)*/gi,"");
    //console.log('url=',url);
    if(api||getElementsByClass('layer','main','DIV')){    //if(getObj('layer0')){
        // РµСЃР»Рё СЂР°Р±РѕС‚Р°СЋ СЃ РІРєР»Р°РґРєР°РјРё, С‚Рѕ РѕС‡РёСЃС‚РёС‚СЊ РІСЃРµ РІРєР»Р°РґРєРё Рё Р·Р°РіСЂСѓР·РёС‚СЊ РІ С‚РµРєСѓС‰СѓСЋ
        //var l=getElementsByClass('layer',null,'div');
        //for(var i=0;i<l.length;i++)l[i].innerHTML='';
        //РѕРїСЂРµРґРµР»СЏСЋ С‚РµРєСѓС‰СѓСЋ РІРєР»Р°РґРєСѓ
        //l='layer'+getlayer();
        url = url + (url.indexOf('?') >= 0 ? '&' : '?') + "perpage=" + encodeURIComponent(t.options[t.selectedIndex].value);
        UpdateUrl(MainUrl=(url+document.location.hash));
        //ajaxLoad(l,url+'&ajax=1');
        if(!obj)obj='main';
        if(api)api=api+(api.indexOf('?')>=0?'&':'?')+url.substr(url.indexOf('?')+1);
        else api=url+'&ajax=1';
        //console.log('Р·Р°РіСЂСѓР¶Р°СЋ ',api,' РІ ',obj);
        ajaxLoad(obj,api);
    }else
        LoadMainUrl(url+(url.indexOf('?')>=0?'&':'?')+"perpage="+encodeURIComponent(t.options[t.selectedIndex].value),true);
    return false;
}

//noinspection JSUnusedGlobalSymbols
function Order(name,obj,api){ // РёСЃРїРѕР»СЊР·СѓРµС‚СЃСЏ РІ kdg_bar
    var s=_GET();
    //console.log(typeof(s['desc']), s['ord']==name);
    if(typeof(s['desc'])=='undefined'){
        if(s['ord']==name)s['desc']='';
    }else{ delete s['desc'];}
    s['ord']=name;
    var url='';
    for(var key in s)url+=(url?'&':'?')+key+(s[key]?'='+s[key]:'');
    location.href=url;
    /*if(api||getElementsByClass('layer','main','DIV')){
     UpdateUrl(url+document.location.hash);
     if(!obj)obj='main';
     else api=url+'&ajax=1';
     ajaxLoad(obj,api);
     }else
     location.href=url;
     //LoadMainUrl(url,true);
     return false;*/
}
function Search(name,obj,api){
    name=getValue(name);
    var s=document.location.search;
    var url=s.replace(/(^|&|\\?)q=(.*?)(?=&|$)/gi, "").replace(/(^|&|\\?)p=(.*?)(?=&|$)/gi, "").replace(/[\\&\\?]$/, '');
    url=(url?url+'&':'?')+'q='+name;
    location.href=url;
}

function getParam(name){ // =_GET
    name=name.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");
    var r=new RegExp("[\\?&]" + name + "=([^&#]*)");
    r=r.exec(window.location.search);
    return (r == null ? "" : decodeURIComponent(r[1].replace(/\+/g, " ")));
}

function getlayer(){    //РѕРїСЂРµРґРµР»СЏСЋ С‚РµРєСѓС‰СѓСЋ РІРєР»Р°РґРєСѓ
    var j=location.search.match( /layer=(\w)*/g );
    return (j?j[0].substring(6):'0');
}

function updateObj(obj, data, bold, blink){
    if(bold)data=data.bold();
    if(blink)data=data.blink();

    //console.log("updateObj:",obj,', ',data);
    var t='',text;
    if(typeof data=='string')data=data.replace(new RegExp("<script([^>]*)>([\\s\\S]*?)<\/script>", "igm"),
        function(str, p1, p2, offset, s){
            //console.log("Р’ РѕС‚РІРµС‚Рµ РµСЃС‚СЊ СЃРєСЂРёРїС‚:",str, p1, p2, offset, s);
            if(p1.indexOf('src=')>0){
                var re2=new RegExp("src=[\'\"](.*?)[\'\"]","i"); var te2=re2.exec(p1);
                if(te2!=null)
                    t=t+"\r\nLoadScript('"+te2[1]+"');";
            }else{ t=t+"\r\n"+p2.replace(/<!\-\-/g,"").replace(/\/\/\-\->/g,"");}
            return "";
    });

    var re1 = new RegExp("<body\\b([^>]*)>([\\s\\S]*?)<\/body>", "img");
    if((text=re1.exec(data))!=null){
        console.error("Р’ РѕС‚РІРµС‚Рµ <body>!");
        data=text[2].replace(/<!\-\-/g,"").replace(/\/\/\-\->/g,"");
    }
    //console.log("2:",obj,t,data);
    if(typeof(obj)!="object"&&obj)obj=document.getElementById(obj);
    if(!obj){
        //console.log("4:",obj,t,data);
        if(data&&trim(data)!=''){var d=fb_win(data,t);if(typeof _cs != 'undefined')_cs.d(); oef(d);}
        else if(t)ExecScript(t);
        return;
    }
    var o=obj;
    do{	if(o.style){
            if(!isVisible(o)) show(o);
    }
    o=o.parentNode;
   }while(o);
   if(obj.id=='main'/*)||(obj.getAttribute('data-main')=='main')*/){
       // РµСЃР»Рё Р±С‹Р»Рѕ РѕС‚РєСЂС‹С‚Рѕ РјРѕРґР°Р»СЊРЅРѕРµ РѕРєРЅРѕ, Р·Р°РєСЂС‹С‚СЊ РµРіРѕ
       fb_close();
        re1=new RegExp("<title>([^<]+)</title>","gim"); text=re1.exec(data);
        if(text!=null){
            var tit=text[1]; document.title=tit; el=getObj('title2');if(el)el.innerHTML=tit;
            data=data.replace(re1, "");
        }
        obj.innerHTML=data;
        if(t)ExecScript(t);

       //MainUrl='http://'+window.location.hostname+MainUrl;
        var el=document.getElementsByTagName('base'); if(el)el=el[0];
       if(!el){el=document.createElement("base");
           document.getElementsByTagName('head')[0].appendChild(el);}
       el.setAttribute('href', MainUrl);
       // РѕР±РЅРѕРІР»СЏСЋ СЃС‡РµС‚С‡РёРєРё
       c=new Image(); c.src="//counter.yadro.ru/hit?t42.6;r"+
           escape(document.location)+((typeof(screen)=="undefined")?"":
           ";s"+screen.width+"*"+screen.height+"*"+(screen.colorDepth?
               screen.colorDepth:screen.pixelDepth))+";u"+escape(MainUrl)+
           ";h"+escape(document.title.substring(0,80))+";"+Math.random();
       //LoadScript(document.location.protocol+'//counter.rambler.ru/top100.jcn?1367185');
       if(typeof yaCounter9489841 == 'object')yaCounter9489841.hit(MainUrl, document.title, null);
       window.setTimeout('oef()',200);
       // РїСЂРѕРєСЂСѓС‚РєР° РЅР° РїРѕР·РёС†РёСЋ РЅР°С‡Р°Р»Р° Р±Р»РѕРєР° main
       ScrollToObj(obj);
       // todo РІ РїСЂР°РІС‹Р№ Р±Р»РѕРє Р·Р°РіСЂСѓР¶Р°СЋ РЅРѕРІСѓСЋ СЂРµРєР»Р°РјСѓ, РЅРёР¶РЅРёР№ Р±Р°РЅРµСЂ Рё Р»Р°Р№РєРё РІРєРѕРЅС‚Р°РєС‚Рµ
       return;
   }
   ajaxEval(obj, data);
   if(t)ExecScript(t);
}

function ScrollToObj(o){
    console.log('scrollToObj',o);
    var o1=o; var pos=0; while(o1.offsetParent){ pos+=parseInt(o1.offsetTop); o1=o1.offsetParent;}
    window.scrollTo(0,pos-10);
    //console.log('window.scrollTo(0,',pos,'-10);');
}

function ajaxEval(obj, data) {
    if(!obj)return console.warn('ajaxEval: obj - РЅРµ РѕРїСЂРµРґРµР»РµРЅ!');
    console.log("ajaxEval(", obj, '<', obj.tagName, '>, data=', data, ', typeof=', typeof (data), ">)");
    if (obj.tagName == 'INPUT' || obj.tagName == 'TEXTAREA') {
        if (obj.value != data) {
            obj.value = data;
            //if(obj.onchange!=null)obj.onchange(obj); // todo РµСЃР»Рё СЃРµСЂРІРµСЂ РІРµСЂРЅРµС‚ РѕС€РёР±РєСѓ Р·РґРµСЃСЊ Р·Р°С†РёРєР»РёС‚СЃСЏ
        }
//   }else if(obj.tagName=='FORM' && typeof(data)=='array'){
//	for(i in window)ajaxEval(obj[i], data[i]);
    } else if (obj.tagName == 'SELECT' || obj.tagName == 'DATALIST') {
        if (typeof (data) == 'number' || typeof (data) == 'string' && data.indexOf('<') < 0) { // СЌС‚Рѕ value
            //alert(obj.tagName+' '+data+' '+typeof(data));
            console.log('ajaxEval:select', obj, '=', data);
            setSelect(obj, data);
        } else {
            // РѕС‡РёСЃС‚РєР° СЃРїРёСЃРєР°
            while (obj.options.length > 0) obj.options.remove(0);
            var re = new RegExp("<option[^<]+</option>", "img");
            data = data.match(re);
            if (data) {
                for (var i = 0; i < data.length; i++) {
                    var value;
                    var text;
                    var re0 = new RegExp("value=[\'\"]([^\'\"]+)[\'\"]?", "i");
                    value = re0.exec(data[i]);
                    value = value == null ? '' : value[1];
                    if (!value) {
                        re0 = new RegExp("value=([^<>]+)", "i");
                        value = re0.exec(data[i]);
                        value = value == null ? '' : value[1];
                    }
                    var re1 = new RegExp("<option[^>]+>([^<]+)</option>", "i");
                    text = re1.exec(data[i]);
                    text = text == null ? null : text[1];
                    var re4 = new RegExp("class=[\'\"]([^\'\"]+)[\'\"]", "i");
                    var defclass = re4.exec(data[i]);
                    var re5 = new RegExp("style=[\'\"]([^\'\"]+)[\'\"]", "i");
                    var style = re5.exec(data[i]);
                    var j = obj.options.length;
                    if (text != null) {
                        var re2 = /selected/i;
                        var defSelected = re2.test(data[i]);
                        obj.options[j] = new Option(text, value, defSelected, defSelected);
                        var re3 = /disabled/i;
                        if (re3.test(data[i])) obj.options[j].disabled = true;
                        if (defclass != null) obj.options[j].className = defclass[1];
                        if (style != null) obj.options[j].style = style[1];
                    } else obj.options[j] = new Option('РћРЁР�Р‘РљРђ!', '');
                }
            }
        }
    } else if (obj[0] && obj[0].tagName == 'INPUT' && obj[0].type == 'radio') {
        console.log('ajaxEval:radio', obj, '=', data);
        for (var i = 0; i < obj.length; i++) if (obj[i].value == data) {
            obj[i].checked = true;
            break;
        }
    } else if (typeof (data) == 'object' && obj.tagName == 'A') {
        // todo !!!!!!!!!!!!!!!!!if(obj.target!=='')&&&&&&&&&&&
        //console.log('data=',data, ', obj=',obj);
        for (var k in data) {
            //console.log(obj,'[',k, '] =',data[k]);
            if (k == 'innerHTML') obj.innerHTML = data[k];
            else obj.setAttribute(k, data[k]);
        }
    } else if (obj.classList && obj.classList.contains('append')) {
        obj.innerHTML += data;
        show(obj);
    } else {
        obj.innerHTML = data;
        show(obj);
    }
}

function ajaxJson(obj, ajaxObj){
    if(obj.tagName!="FORM"&&obj.form)obj=obj.form;// СЌС‚Рѕ Р±С‹Р» СЌР»РµРјРµРЅС‚ С„РѕСЂРјС‹
    if(obj.tagName!="FORM") {
        if (obj.form) {
            obj = obj.form;
        } else {
            log("obj.tagName", obj.tagName);
            ajaxEval(obj, ajaxObj);
            return;
        }
    }
    var pos,option;
    for(var key in ajaxObj){
        var o=obj[key]; if(typeof o === 'undefined')o=getObj(key);
        console.log("ajaxJson: key=", key, "o=", o, "typeof(o)=", typeof(o), "ajaxObj[]=", typeof(ajaxObj[key]), ajaxObj[key]);
        if(typeof(ajaxObj[key])=='object'){
            if(typeof(o)=='object'){
                if( o.tagName=='SELECT' || o.tagName=='DATALIST') {
                    console.log(o.tagNam, o);
                    //o.options = [];
                    while (o.options.length > 0)o.options.remove(0);
                    var j = 0;
                    s = ajaxObj[key];
                    for (var k in s) {
                        var m = s[k];
                        if (typeof (m) == 'object') {
                            if (typeof (m['selected']) == 'undefined') m['selected'] = false;
                            if (typeof (m['value']) == 'undefined') m['value'] = k;
                            o.options[j++] = new Option(m['text'], m['value'], m['selected'], m['selected']);
                            console.log('text=',m['text'], ', value=',m['value'] ,', selected=',m['selected']);
                            for (var k1 in m) if (k1 != 'text' && k1 != 'value' && k1 != 'selected') o.options[j - 1].setAttribute(k1, m[k1]);
                        } else {
                            console.log('m=',m, ', k=',k);
                            //o.options[j++] = new Option(m, k, false, false);
                            option=document.createElement("option");
                            option.value=option.text=s[k];
                            o.appendChild(option);
                        }
                    }
                    //console.log('РћР±СЂР°Р±РѕС‚РєР° cs1:',o.name.substring(o.name.length - 3));
                    if (o.name&&o.name.substring(o.name.length - 3) == '_cs') {
                        //console.log('РћР±СЂР°Р±РѕС‚РєР° cs2:',o.name);
                        o.style.visibility = 'visible'; // РґРµР»Р°СЋ _cs РІРёРґРёРјС‹Рј
                        /*if (o.options.length == 1) {_cs.cha();_cs.chd();}*/
                    }
                }
            }else if(typeof(o)=='undefined' && getObj(key)){
                //console.log('ajaxEval(',getObj(key),',', ajaxObj[key]);
                ajaxEval(getObj(key),ajaxObj[key]);
            }else{
                //console.log("СЃРѕР·РґР°СЋ input name=",key, ', o=',o,', typeof(o)=',typeof(o));
                var s=(typeof(o)=='undefined'?document.createElement("input"):o);
                //console.log(o);
                s.setAttribute('name', key);
                s.setAttribute('type', 'hidden');/*РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ СЃРєСЂС‹С‚С‹Р№*/
                if(typeof(o)=='undefined')obj.appendChild(s);
                o=ajaxObj[key];
                for(k in o)s.setAttribute(k, o[k]);
                //if(s.onchange!=null)s.onchange(s);
            }
        }else if(typeof(o)=='object'/*typeof(o)!='undefined'&&typeof(o)!='null'*/){
            //console.log('ajaxEval(',o,',', ajaxObj[key]);
            ajaxEval(o, ajaxObj[key]);// Р·РґРµСЃСЊ РІС‹Р»РµС‚Р°РµС‚ РІ "use strict"
        }else if((pos=key.indexOf('.'))>0){ // РёРјСЏ.Р°С‚СЂРёР±СѓС‚=Р·РЅР°С‡РµРЅРёРµ
            //console.log('РёРјСЏ.Р°С‚СЂРёР±СѓС‚=Р·РЅР°С‡РµРЅРёРµ(',key);
            o=key.substr(0,pos);
            o=(typeof(obj[o])!='undefined'&&typeof(obj[o])!='null' ? obj[o] : getObj(o));
            if(typeof(o)!='undefined'&&typeof(o)!='null'){
                s=key.substr(pos+1);
                if(s=='disabled') {
                    o.disabled = ajaxObj[key];
                }else if(s=='class') {
                    o.className = ajaxObj[key];
                    //console.log(o, o.className);
                }else if(s=='value'&&o.tagName=='SELECT'){
                    o.options.length=0;
                    var t=ajaxObj[key]; s='';
                    //console.log("name=",o.name);
                    if(o.name.substr(o.name.length-3,3)=='_cs'){
                        s=eval('o.form.'+o.name.substr(0,o.name.length-3));
                        //console.log("s=",s,", n=",'o.form.'+o.name.substr(0,o.name.length-3));
                        if(s)_cs.cho=t=s.value; // text option Р±РµСЂСѓ РёР· klient.value, value option Р±РµСЂСѓ РёР· ajaxObj['klient_cs']
                    }                      // text, value
                    o.options[0]=new Option(t, ajaxObj[key],true,true);
                    if(s){var o1=s.getAttribute('after'); if(o1)eval(o1);}
                }else o.setAttribute(s, ajaxObj[key]);
            }//else console.error("РѕС€РёР±РєР° РІ ",key, "РґР»СЏ ",ajaxObj[key]);

        } else ajaxId(ajaxObj, key);
    }
    if(obj.style)obj.style.display='block';
}


function ajaxId(ajaxObj,key){
    var o;
    console.log('ajaxId',ajaxObj,key);
    if(o=getObj(key)){
        ajaxEval(o,ajaxObj[key]);

    }else if(key=='error'){
        fb_err('<div class="error">'+ajaxObj[key]+'</div>');
    }else if(key=='message'){
        fb_mes('<div class="message">'+ajaxObj[key]+'</div>');

    }else if(key=='form_errors'){
        var s=ajaxObj[key], m='';
        for(var key1 in s)m+=(m?', ':'')+s[key];
        fb_err('<div class="error">'+m+'</div>');

    }else if(key=='m'){
        eval(ajaxObj[key]);

    }else if(key=='status'){

    }else if(key=='location'){
            window.location.href = String(ajaxObj[key]);
    }else console.warn("РЅРµС‚ id=",key, "РґР»СЏ ",ajaxObj[key]);
}

function ajaxApiCallback(obj, data) {
//СЂР°Р·Р±РѕСЂ СЃС‚Р°РЅРґР°СЂС‚РЅРѕРіРѕ РѕС‚РІРµС‚Р° API
    console.log("ajaxApiCallback obj: ", obj, ", data: ", data);
    var o=0, out='', factor = 0;
    if(typeof data !== "object") {
        try {
            data = JSON.parse(data);
        } catch (e) {
            console.error("ajaxApiCallback parse Error: ", e.name + ":" + e.message + "\n" + e.stack);
            return false;
        }
    }
    if ('inputs' in data) {
        if(data.inputs.length > 0) {
            factor++;
            if(typeof data.inputs === 'string') fb_win(data.inputs);
            //РІ РѕС‚РІРµС‚Рµ РїСЂРёР»РµС‚РµР»Р° С„РѕСЂРјР°. СЂРёСЃСѓРµРј
            //drawInputs(obj, data.inputs); // todo РґРѕРґРµР»Р°С‚СЊ 422 !!!
        }
    }

    if ('form_errors' in data && data.form_errors) {
        factor++;
        //РІ РѕС‚РІРµС‚Рµ РѕС€РёР±РєРё РїРѕР»РµР№ С„РѕСЂРјС‹.
        var errors=data.form_errors;
        console.log('form_errors=',errors);
        for (var name in errors) {
            var r=errors[name];
            console.log("displayFormErrors: ",name,'=',r);
            if(typeof r === "object") {
                    r = "";
                    for (var key in errors[name]) r+=errors[name][key] + "<br>";
            }
            var o = document.querySelector("span#error-"+name);
            if(o) {
            updateObj(o,r);
            move(o);
            }else{
                console.warn("РќРµС‚ span#error-"+name);
                if (!('error' in data))data.error=r;
            }
            //window.scrollTo({top:erContainer.getBoundingClientRect().top, behavior: "smooth" });
        }
        delete data['form_errors'];
    }
    if(data['status'] == 404 && !('error' in data) && !('message' in data) ) data.error='РќРµ РЅР°Р№РґРµРЅРѕ!!';
    if(data['status'] == 550 && !('error' in data) && !('message' in data) ) data.error='РќРµС‚ РїСЂР°РІ РґРѕСЃС‚СѓРїР°!!';


    if ('message' in data || 'error' in data) {
        if ('message' in data) {
            factor++;
            if (isVisible(obj)) {
                if (obj.tagName == 'FORM') {
                    o = obj.querySelector('.message') || document.querySelector('#message');
                    if (!o && (o = document.querySelector('.info') || document.querySelector('#info'))) {
                        addClass(o, 'message');
                        removeClass(o, 'error');
                    }
                } else {
                    o = obj;
                    addClass(o, 'message');
                    removeClass(o, 'error');
                }
            } else o = 0;
            out = data.message + ( ('location' in data) ? '<br><a class="button" href="' + data.location + '"> РџСЂРѕРґРѕР»Р¶РёС‚СЊ </a>' : '' );
            delete data['message'];
    }
    if ('error' in data) {
        factor++;
            if (isVisible(obj)) {
                if (obj.tagName == 'FORM') {
                    o = obj.querySelector('.error') || document.querySelector('#error');
                    if (!o && (o = document.querySelector('.info') || document.querySelector('#info'))) {
                        addClass(o, 'error');
                        removeClass(o, 'message');
                    }
            }else {
                    o = obj;
                    addClass(o, 'error');
                    removeClass(o, 'message');
            }
            } else o = 0;
            out = (out == '' ? '' : out + '<br>' ) + data.error + ( ('location' in data) ? '<br><a class="button" href="' + data.location + '"> РџСЂРѕРґРѕР»Р¶РёС‚СЊ </a>' : '' );
            if (o&&o.tagName!='A') {
                o.innerHTML = out;
                show(o);
            }
            else fb_err(out);
        //castError(data.error + ( ('location' in data) ? '<br><a class="button" href="'+data.location+'"> РџСЂРѕРґРѕР»Р¶РёС‚СЊ </a>' : '' ) );
            delete data['error'];
        } else if (out) {
            if (o) {
                o.innerHTML = out;
                show(o);
            }
            else fb_mes(out);
        }
            }else {
        if (o = document.querySelector('.info') || document.querySelector('#info')) hide(o);
    }
    if ('location' in data) {
        factor++;
        //РІ РѕС‚РІРµС‚Рµ РїРµСЂРµР°РґСЂРµСЃР°С†РёСЏ
        window.location.href = String(data.location);
    }
    if(obj && (obj.tagName=='FORM' || obj.form && obj.form.tagName=='FORM')) {
        console.log('Р’С‹Р·С‹РІР°СЋ РґР»СЏ С„РѕСЂРјС‹ ajaxJson(',obj, data,')');
        ajaxJson(obj, data);
        factor++;
    }
    if (data.status) { // if (data['status'] == 200) {
        factor++;
        if('callBack' in data) {
            var d = data.callBack.replace(/\n/g, "").replace(/\r/g, "");
            console.log('callBack:', d);
            eval(d);
        }else if( obj && obj.target && obj.target==='_self') {
            for(var key in data) {
                if (key !== 'status'&&(k=getObj(key))) ajaxJson(k, data[key]);
            }
        } else {
                ////////////////////////history.back();
                //return true;
        }
        //РІ РѕС‚РІРµС‚Рµ РїСЂРёР»РµС‚РµР» callback РІС‹РїРѕР»РЅСЏРµРј РµРіРѕ
    }

    console.log('factor=',factor);
    //return 1;
    return factor?data:0;
}

var o429=null;
function ajaxCallBack(obj, ajaxObj, callback){
return function(){
    if(ajaxObj.readyState==4){
            if(ajaxObj.oldreadyState==ajaxObj.readyState)return;
            console.log("ajaxCallBack obj: ", obj, ajaxObj.readyState, ajaxObj, ', callback=',callback);
            ajaxObj.oldreadyState=ajaxObj.readyState;

       if(callback){console.log('callback:',callback);  if(!callback(obj,ajaxObj))return;}
       hide('wait');
       var fcb, onsuccess, t=ajaxObj.responseText, ct=ajaxObj.getResponseHeader("Content-Type");
       if(ajaxObj.status==200 || ajaxObj.status>=400){
           //console.log("Content-Type:",ajaxObj.getResponseHeader("Content-Type"), "responseText: ",t);
            if(t.length<1){
               console.log('РџСѓСЃС‚РѕР№ responseText');
            }else if(ct.indexOf("javascript")>=0){
                //t=t.replace(/\n/g,";").replace(/\r/g,"");
                console.log("eval.JS: ",t);
	        //eval(t.replace(/\n/g,";").replace(/\r/g,""));
                fcb=function(o){console.log('Р’С‹РїРѕР»РЅСЏСЋ eval(', o,') РІ РєРѕРЅС‚РµРєСЃС‚Рµ this=',this);if(!obj)obj=this;
                try{eval(o);} catch (e){console.error("eval Error: ",e.name + ":" + e.message + "\n" + e.stack);}};
                fcb.call((obj?obj:ajaxObj.this), t);
            }else if(ct.indexOf('json')>=0) {
                try {
                    var data = JSON.parse(t);
                } catch (e) {
                    console.error("ajaxApiCallback parse Error: ", e.name + ":" + e.message + "\n" + e.stack);
                    return;
                }
                console.log("ajaxCallBack data", obj, ajaxObj);
                var d;
                if ((d=ajaxApiCallback(obj, data))){
                    if(data.status==200 && !data.error){
                        onsuccess = (d.onsuccess ? d.onsuccess : (ajaxObj.onsuccess ? ajaxObj.onsuccess : (obj ? obj.getAttribute('onsuccess') : '')));
                        console.log('ajaxApiCallback-onsuccess: ', obj, onsuccess);
                        if (!d.error && !d.form_errors && onsuccess && onsuccess != null) {
                            if ((d = document.querySelector("#mcm-api-error"))) d.remove();
                            fcb = function (o, data) {
                                console.log('Р’С‹РїРѕР»РЅСЏСЋ eval(', o, ') РІ РєРѕРЅС‚РµРєСЃС‚Рµ this=', this);
                                try {
                                    eval(o);
                                } catch (e) {
                                    console.error("eval Error: ", e.name + ":" + e.message + "\n" + e.stack);
                                }
                            };
                            fcb.call((obj ? obj : ajaxObj.this), onsuccess, data);
                        }
                    }
                    console.log('ajaxApiCallback return 1');
                    return;
                }
                console.log('ajaxApiCallback return 0');
                if (obj) {
                    if (obj.tagName==='DIV') {
                        updateObj(obj, t/*.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/,\"/g, ", \"")*/);
                    } else ajaxJson(obj, data);
                }
            }else if(ct.indexOf("octet-stream")>=0){
                var a=document.createElement("a");
                a.href = 'data:'+ct+',' + encodeURIComponent(t);
                a.target = '_blank';
                var cd=ajaxObj.getResponseHeader("Content-Disposition");
                if(cd){var i=cd.indexOf('filename='); a.download=cd.substring(i+10,cd.length-1);}
                else {console.error('РќРµС‚ РІ РѕС‚РІРµС‚Рµ РёРјРµРЅРё С„Р°Р№Р»Р°!'); a.download='filename.csv';}
                console.log('Р—Р°РіСЂСѓР·РєР° С„Р°Р№Р»Р°', a.download);
                document.body.appendChild(a); a.click();
            }else {
                //d=(ct.indexOf('text/plain')>=0 ?  t.replace(/</g, "&lt;").replace(/>/g, "&gt;")/*.replace(/,\"/g, ", \"")*/ : t );
                if(ajaxObj.this && ajaxObj.this.classList.contains('modal')) {
                    updateObj('', t);
                }else if(ajaxObj.this && ajaxObj.this.target) {
                    if(ajaxObj.this.target.indexOf('this')>=0){
                        fcb=function(target,t){console.log('Р’С‹РїРѕР»РЅСЏСЋ updateObj(', target,') РІ РєРѕРЅС‚РµРєСЃС‚Рµ this=',this);updateObj(eval(target), t);};
                        fcb.call((obj?obj:ajaxObj.this),ajaxObj.this.target,t);

                    }else updateObj(ajaxObj.this.target, t);
                }else  updateObj(obj, t);

                onsuccess=(ajaxObj.onsuccess?ajaxObj.onsuccess:(obj?obj.getAttribute('onsuccess'):''));
                console.log('ajaxApiCallback-onsuccess: ', obj, onsuccess);
                if ( onsuccess ) {
                    fcb=function(o){console.log('Р’С‹РїРѕР»РЅСЏСЋ eval(', o,') РІ РєРѕРЅС‚РµРєСЃС‚Рµ this=',this);eval(o);};
                    fcb.call((obj?obj:ajaxObj.this),onsuccess);
                }

                /* else if (obj.tagName == 'DIV')updateObj(obj, t);
                else ajaxJson(obj, t);*/
            }/*
            }else updateObj(obj, t);
       }else if(ajaxObj.status==429){
           o429=obj;
           updateObj('', t);
       }else if(ajaxObj.status==0&&ajaxObj.statusText=='') {
        console.log('ajaxObj:', ajaxObj, obj.nodeType);
        //if(obj.nodeType==1)alert('Р—Р°РїСЂРѕСЃ РЅРµ РІС‹РїРѕР»РЅРµРЅ!'); else updateObj(obj, 'Р—Р°РїСЂРѕСЃ РЅРµ РІС‹РїРѕР»РЅРµРЅ!',1,1);
    */
       }else{
            updateObj(''/*РёРЅР°С‡Рµ РїРѕСЂС‡Сѓ РїРѕР»Рµ РІРІРѕРґР°*/, (t ? t : 'РЎС‚Р°С‚СѓСЃ: '+ajaxObj.status+' '+ajaxObj.statusText+ajaxObj.getAllResponseHeaders()),1,1);
       }
    }else{
        if(ajaxObj.readyState==3){
            if (ajaxObj.chat || (obj && obj.classList && obj.classList.contains('chat'))) {
                console.log("ajaxObj.readyState == ",ajaxObj.readyState);
                obj.innerHTML=ajaxObj.responseText;
            }
        }
    }
}}

function oef(d){// Р¦РёРєР» РїРѕ РІСЃРµРј СЃСЃС‹Р»РєР°Рј, РѕРїРёСЃР°РЅРёРµ РІ htmlweb.ru/other/hidden_ref.php
/*var mail="kdg"+'@'; mail=mail+window.location.hostname;
if(el=document.getElementById('mail'))if(el.nodeName=='A'){
el.appendChild( document.createTextNode( mail ) );
el.href="mai"+"lto:"+mail;
}*/
if(!d){
    d=document;
    addEvent(d, 'click', oef_d);// l.onclick=LoadMain;
    //$(".ipage").ipage();
    //addEvent(d, 'scroll', $(".ipage").ipage("AutoLoadContent"));
}
console.log('oef',d, d.links);
var pos, h;
if(d.links)for(var i=0; i<d.links.length; i++) {
        var l=d.links[i];
        var lp=l.pathname;
if(l.id=='mail'||l.className=='mail'){/*СЃС‚СЂР°РЅРёС†Р° РєРѕРЅС‚Р°РєС‚С‹*/
    //console.log(l);
    var mail="kdg"+'@'; mail=mail+window.location.hostname;
    l.appendChild( document.createTextNode( mail ) );
    if(l.href==document.location)l.href="mai"+"lto:"+mail;
}else if(l.hostname.indexOf(window.location.hostname)<0 && l.className!='link'){
    l.target='_blank';
    pos=l.href.indexOf('/',10);
    if(pos>=0 && l.onclick==null){
	l.onclick=new Function('this.href="'+l.href+'";');
	l.href=l.href.slice(0,pos);
    }
}else if(lp.substring(0,3)=='/G/'){
    l.target='_blank';
    h='http:/'+l.href.substr(l.href.indexOf('/G/')+2);
    pos=h.indexOf('/',10);
    if(pos>0 && l.onclick==null){ // РїСЂСЏС‡Сѓ ref СЃСЃС‹Р»РєСѓ
	l.onclick=new Function('this.href="'+h+'";');
	l.href=h.substr(0,pos);
    }else l.href=h;
}else if(lp.substring(0,4)=='/Gs/'){
    l.target='_blank';
    //l.href='https:/'+l.href.substr(l.href.indexOf('/Gs/')+3);
    h='https:/'+l.href.substr(l.href.indexOf('/Gs/')+3);
    pos=h.indexOf('/',10);
    if(pos>0 && l.onclick==null){ // РїСЂСЏС‡Сѓ ref СЃСЃС‹Р»РєСѓ
        l.onclick=new Function('this.href="'+h+'";');
        l.href=h.substr(0,pos);
    }else l.href=h;
}else if(!document.getElementById('main')){
}else if(/*document.location.pathname.indexOf('function')>=0 &&*/
    lp.indexOf('function')>=0 && l.onclick==null ){ //	l.href.indexOf('#')<0 &&
    addEvent(l, 'click',LoadMain);// l.onclick=LoadMain;
//}else if(lp.indexOf('/example/')>=0 && lp.indexOf('/index.')<0 && lp.substring(lp.length-1)!='/' && l.onclick==null ){
    //addEvent(l, 'click',InWin);// l.onclick=LoadMain;
}//else //if(l.href.hostname==document.location.hostname)
//	addEvent(l, 'click',LoadMain);// l.onclick=LoadMain;
//else alert(document.links[i].href);
}
    //addEvent(document, 'click', oef_d);// l.onclick=LoadMain;
    /*РїРѕРґСЃРІРµС‚РєР° РєРѕРґР°*/
    if(document.querySelector('code.language-html')||document.querySelector('code.language-php')){
        if(!document.hljs)LoadScript('/highlight.pack.js',function(){hljs.tabReplace='В В В В ';hljs.initHighlighting();});
    }
    var o;
    if(document.location.hash||_GET('layer'))setTimeout(layer_,300);
    setTimeout(function(){if(adsOk<1){
        console.log('Adblock test',adsOk);
        var u,o;
        o=$('.adsbygoogle')[0];
        if(o && !isVisible(o)) adsOk = -5;
        else if (o && o.firstElementChild&&o.firstElementChild.firstElementChild&&o.firstElementChild.firstElementChild.childElementCount===0) adsOk = -4;
        else if(adsOk==0){
            u=document.querySelectorAll( 'ins.adsbygoogle iframe' );
            console.log('Adblock test1',u);
            if(u.length>0){
                //console.log('РїСЂРѕРІРµСЂСЏСЋ РїСѓСЃС‚РѕС‚Сѓ iframe body');
                u.forEach(function(e){
                    if(e.contentDocument&&e.contentDocument.body.innerHTML.length>30 || e.contentWindow&&e.contentWindow.length>=2){
                        adsOk=1;
                        console.log('Adblock РµСЃС‚СЊ СЂРµРєР»Р°РјРЅС‹Р№ Р±Р»РѕРє',e.parentNode);
                    }else if(adsOk!=1 && inViewport(e.parentNode)) {
                        console.warn('Adblock РµСЃС‚СЊ РїСѓСЃС‚РѕР№ СЂРµРєР»Р°РјРЅС‹Р№ Р±Р»РѕРє', e.parentNode, e.contentDocument?e.contentDocument.body.innerHTML.length:-1, e.contentWindow?e.contentWindow.length:-1);
                        //adsOk = -6; // РЅРµ СѓСЃРїРµРІР°РµС‚ РґРѕРіСЂСѓР·РёС‚СЃСЏ РіСѓРіР»
                    }
                });
                //if(adsOk==0)adsOk=1;
            }else if((u=$('#rekl img[height="600"]')) && u.length>0 && u[0] && !isVisible(u[0])){
                adsOk=-7;
            }else if((u=document.querySelectorAll( 'ins.adsbygoogle' ))&&u.length>0){
                // РІ СЌС‚РѕС‚ РјРѕРјРµРЅС‚ РіСѓРіР» РЅРµ РІ Р·РѕРЅРµ РІРёРґРёРјРѕСЃС‚Рё Рё РІ РЅРµРіРѕ РјРѕРі РЅРµ Р·Р°РіСЂСѓР·РёС‚СЊСЃСЏ С„СЂРµР№Рј
                u.forEach(function(e){
                    if(inViewport(e)){
                        adsOk=-8;
                        console.log('Adblock РµСЃС‚СЊ РІРёРґРёРјС‹Р№ СЂРµРєР»Р°РјРЅС‹Р№ Р±Р»РѕРє Р±РµР· СЂРµРєР»Р°РјС‹',e);
                    }
                });
            }
            console.log('Adblock test2',u,adsOk);
        }
        if(0&&adsOk<0){
            u=document.querySelectorAll( 'pre.adb' );
            console.warn('Adblock detected!',u,adsOk);
            for(i=0;i< u.length;i++){ // С…СЂРµРЅ С‚РµР±Рµ, Р° РЅРµ РїСЂРёРјРµСЂС‹
                //if(u[i].innerHTML.length>200) {
                    u[i].innerHTML = "<img src='/pic/adbock.jpg' style='float:left;margin-right:20px;'><h2 onclick='Adb1Banner();return !1'>Р—РґРµСЃСЊ Р±С‹Р» РёСЃС…РѕРґРЅС‹Р№ РєРѕРґ РїСЂРёРјРµСЂР°.<br>Р”Р»СЏ РµРіРѕ РїСЂРѕСЃРјРѕС‚СЂР° РѕС‚РєР»СЋС‡РёС‚Рµ, РїРѕР¶Р°Р»СѓР№СЃС‚Р°,<br>AdBlock РЅР° htmlweb.ru<br>Рё РѕР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ</h2>";
                //}
            }
            u=document.querySelector( 'div.ase>ins.body' );
            if(u)u.parentNode.innerHTML="<a href='/Gs/1ps.ru/context/?p=216568' target=_blank style='display:block;margin:0 auto;width:468px;'><img src='/pic/pp-1.gif'></a>";

            u=document.querySelectorAll( 'div.ase>ins.bottom' );
            for(i=0;i< u.length;i++) u[i].parentNode.innerHTML="<a href='/Gs/promopult.ru/ref/6d4429e8080ec5ec' target=_blank style='display:block;margin:0 auto;width:700px;'><img src='/pic/pp700x60-"+Math.ceil(Math.random()*3)+".gif'></a>";
            if((u=$('#rekl img[height="600"]')) && u[0])u[0].height=601;
            if(u=$('body>div:first-of-type:not(#wrap) a')[1]){
                u.style.width='780px';
                u.parentNode.insertAdjacentHTML('beforeend', '<span onclick="Adb1Banner();return !1" class="error hand">РћС‚РєР»СЋС‡РёС‚Рµ AdBlock!</span>');
            }

        }
    }},3000);

    if(d==document) { // РґР»СЏ РґРѕРєСѓРјРµРЅС‚Р° РѕС‚РєСЂС‹РІР°СЋ С„РѕСЂРјСѓ СѓРєР°Р·Р°РЅРЅСѓСЋ РїРѕСЃР»Рµ #
        o = String(document.location.hash).substr(1);
        if (o && (o = getObj(o))){
            console.log('РґР»СЏ РґРѕРєСѓРјРµРЅС‚Р° РѕС‚РєСЂС‹РІР°СЋ С„РѕСЂРјСѓ СѓРєР°Р·Р°РЅРЅСѓСЋ РїРѕСЃР»Рµ #',o);
            if(o.classList.contains('ajax')||o.classList.contains('modal')){
                o.click();
            }else if(o.classList.contains('target')){
                show(o);
            }else if(!isVisible(o) && (e=o.innerHTML))fb_win(e);
        }
    }

    if(getObj('vk_comments')||getObj('vk_like'))LoadScript("https://vk.com/js/api/openapi.js?168", function(){
        VK.init({apiId: 2055240, onlyWidgets: true});
        var o = getObj('vk_comments'), b = getObj('vk_like');
        if (b) {
            try {
                VK.Widgets.Like('vk_like', {type: 'full', pageUrl: getUrl()});
                console.log('Load vk_like');
            } catch (e) {
                console.error('VK:error:', e)
            }
        }
        if (o.innerHTML == '') {
            try {
                VK.Widgets.Comments('vk_comments', {
                    limit: 10,
                    width: '630',
                    attach: false,
                    onChange: addCommentCallback
                });
                console.log('Load vk_comments:', o.innerHTML);
            } catch (e) {
                console.error('VK:error:', e)
            }
        }
    });


}


function SendComment(){
  var formComment=document.frmcomment;
  if(!formComment.comment.value){updateObj('answer', 'РџСѓСЃС‚РѕР№ РєРѕРјРјРµРЅС‚Р°СЂРёР№!',1,1); return;}
  if(!IsMail(formComment.mail)){updateObj('answer', 'Mail РёР»Рё РїСѓСЃС‚РѕР№ РёР»Рё РєРѕСЂСЂРµРєС‚РЅС‹Р№!',1,1); return;}
 var str='';
 for (var i=0; i<formComment.length; i++) if(formComment[i].name){
     str=str+encodeURIComponent(formComment[i].name)+'='+encodeURIComponent(formComment[i].value)+'&';
     }
  str=str.slice(0,-1);
  ajaxLoad('answer','/load/send.php','РћС‚РїСЂР°РІРєР°...', str)
}

function SendDonate(prm){
 var formComment=document.frmcomment;
 if(!formComment.comment.value){updateObj('answer', 'РџСѓСЃС‚РѕР№ РєРѕРјРјРµРЅС‚Р°СЂРёР№!',1,1); return false;}
 if(!IsMail(formComment.mail.value)){updateObj('answer', 'Mail РёР»Рё РїСѓСЃС‚РѕР№ РёР»Рё РєРѕСЂСЂРµРєС‚РЅС‹Р№!',1,1); return false;}
 if(prm){
    formComment.wm.LMI_PAYEE_PURSE=formComment.wm.options[formComment.wm.selectedIndex].value;
    return true;
 }
 var str='';
 for (var i=0; i<formComment.length; i++) if(formComment[i].name){
     str=str+encodeURIComponent(formComment[i].name)+'=';
    if(formComment[i].tagName=='SELECT') str=str+encodeURIComponent(formComment[i].options[formComment[i].selectedIndex].value)+'&';
    else str=str+encodeURIComponent(formComment[i].value)+'&';
     }
 str=str.slice(0,-1);
 ajaxLoad('answer','/load/donate.php','РћС‚РїСЂР°РІРєР°...', str);
 return false;
}

Function.prototype.SendFormBind = function(object) {
    var method = this;
    return function() {
        return method.apply(object, arguments)
    }
};

function BuildHttp(frm, wait){
    var str='';
    if(frm.tagName=='INPUT'){/*РїРµСЂРµРґР°РЅ input type=submit*/
        if(frm.name)str=encodeURIComponent(frm.name)+'='+encodeURIComponent(frm.value)+'&';
        frm=frm.form;
    }
    var els=frm.getElementsByTagName("INPUT");
    var elsLen=els.length, v;
    var j,i;
    for (i=0, j=0; i < elsLen; i++)
        if( els[i].type=='submit' && wait ) {
            els[i].disabled=true;
            v=els[i].value;
            if(v)els[i].value='РћР¶РёРґР°Р№С‚Рµ...';
            window.setTimeout(function(o,v){return function(){o.disabled=false;o.value=v;}}(els[i],v),3000);
        }
    for (i=0; i<frm.length; i++) if(frm[i].name){
        if(frm[i].disabled)continue;
        //console.log('BuildHttp:',frm[i].tagName,frm[i].name,frm[i].selectedOptions);
        if(!frm[i].name){
        }else if(frm[i].tagName=='SELECT'/*&&frm[i].selectedIndex>=0*/){
            if(frm[i].selectedOptions/* && frm[i].getAttribute('multiple')*/){
                for (var key in frm[i].selectedOptions){
                    if(frm[i].selectedOptions[key].value && !frm[i].selectedOptions[key].disabled ) {
                        str=str+encodeURIComponent(frm[i].name)+'='+encodeURIComponent(frm[i].selectedOptions[key].value)+'&';
                        //alert(frm[i].selectedOptions[key].value);
                    }
                }
            } else if(frm[i].selectedIndex>=0 && !frm[i].options[frm[i].selectedIndex].disabled){
            str=str+encodeURIComponent(frm[i].name)+'='+encodeURIComponent(frm[i].options[frm[i].selectedIndex].value)+'&';
            }
        }else if((frm[i].tagName=='INPUT')&& ((frm[i].type=='radio')|| (frm[i].type=='checkbox'))){
            if(frm[i].checked) str+=encodeURIComponent(frm[i].name)+'='+encodeURIComponent(frm[i].value)+'&';
        }else if(frm[i].tagName=='INPUT' && frm[i].type=='submit' ){
            str=str+encodeURIComponent(frm[i].name)+(frm[i].value?'='+encodeURIComponent(frm[i].value):'')+'&';
        }else if(frm[i].tagName=='INPUT' && frm[i].type=='file' ){
            file=frm[i];
            console.error('Р¤Р°Р№Р» РЅРµ Р±СѓРґРµС‚ РѕС‚РїСЂР°РІР»РµРЅ РЅР° СЃРµСЂРІРµСЂ!');
            if (!frm[i].type || !frm[i].type.match(/image.*/)){
                alert('Р—Р°РіСЂСѓР¶Р°РµРјС‹Р№ С„Р°Р№Р» '+name+' РёРјРµРµС‚ РЅРµРґРѕРїСѓСЃС‚РёРјС‹Р№ С‚РёРї '+frm[i].type+'!');
                return;
            }
            var fileSize = parseInt(('size' in file ? file.size : file.fileSize )/100000)/10;
            if(document.maxImageSize && fileSize>document.maxImageSize){
                alert('Р—Р°РіСЂСѓР¶Р°РµРјС‹Р№ С„Р°Р№Р» '+name+' РёРјРµРµС‚ СЂР°Р·РјРµСЂ '+fileSize+' РњРµРіР°Р±Р°Р№С‚.\nР”РѕРїСѓСЃС‚РёРјРѕ РЅРµ Р±РѕР»РµРµ '+document.maxImageSize+' РњР±!');
                _fl.resizeImage(obj,url,file);
                return;
            }
            str=str+encodeURIComponent(frm[i].name)+'='+encodeURIComponent(frm[i].getAsFile())+'&';
        }else{
            if(frm.method=='GET') str=str+encodeURIComponent(frm[i].name)+(frm[i].value?'='+encodeURIComponent(frm[i].value):'')+'&';
            else str=str+encodeURIComponent(frm[i].name)+'='+(frm[i].value?encodeURIComponent(frm[i].value):'')+'&';
            }
    }
    str=str.slice(0,-1);
    return str;
}

/** СѓРЅРёРІРµСЂСЃР°Р»СЊРЅР°СЏ РѕС‚РїСЂР°РІРєР° С„РѕСЂРјС‹ РЅР° onsubmit РёР»Рё РЅР° onclick
 */
function SendForm(obj,t,msg,AddHistory){
    if(!t)t=obj;
    var frm=(t.tagName==='INPUT')?t.form:t;/*РїРµСЂРµРґР°РЅ input type=submit*/
    var fcb, s=frm.querySelectorAll('INPUT[type=submit]');
    if(s){
        s.forEach(function (e) {e.disabled = true});
        fcb=function(){
            this.forEach(function (e) {e.disabled = false;
                var frm = this.form;
                console.log("fcb_form; ",frm);});

            //ajaxObj.caller=frm;
            return true; // С‡С‚РѕР±С‹ РѕС‚СЂР°Р±РѕС‚Р°Р» РґР°Р»СЊС€Рµ onsuccess
        }.SendFormBind(s);
    }else fcb=null;
    var os=frm.getAttribute('data-onsuccess'); if(!os)os=frm.onsuccess;
    if(os){
        if(obj) {
            if(typeof(obj)!="object"){
                var o=document.getElementById(obj);
                o.onsuccess = os;
            }else {
                obj.onsuccess = os;
            }
        } else {
            obj = os;
        }
    }
    if(frm.method==='get'){
        var str=BuildHttp(t,!0);
        ajaxLoad(obj, frm.action+(frm.action.indexOf('?')>0?'&':'?')+str, (msg||msg==null ? msg : 'РћС‚РїСЂР°РІРєР°...'),'', fcb);
        if(AddHistory)UpdateUrl(MainUrl=(frm.action.indexOf('/api.php?')!==-1?frm.action.replace('/api.php?','/?'):frm.action)+(str?(frm.action.indexOf('?')!==-1?"&":"?"):'')+str);
    }else{
        str=new FormData(frm);
        if(t.tagName==='INPUT' && t.name)str.append(t.name, t.value);
        ajaxLoad(obj, frm.action, (obj && (msg||msg==null) ? msg : 'РћС‚РїСЂР°РІРєР°...'), str, fcb);
    }

    if(obj!='info' && !os)fb_close();
    return false;
}

function SendReset(f) {
    if(f.tagName=='INPUT') f=f.form;
    for(var i=0;i< f.length;i++)f[i].disabled = true;
    f.submit();
    return false;
}

function LoadMain(e0, o){
    var e=e0||window.event;
 if(e){if(e.ctrlKey||e.shiftKey)return true;} // РµСЃР»Рё РЅР°Р¶Р°С‚Р° Ctrl РёР»Рё Shift, С‚Рѕ Р·Р°РіСЂСѓР¶Р°С‚СЊ РІ РѕС‚РґРµР»СЊРЅРѕРј РѕРєРЅРµ

    e.stopPropagation ? e.stopPropagation() : (event.cancelBubble=true);

    if(!o)o = getEventTarget(e0);
    if(o.nodeName!='A'&&o.parentNode&&!o.classList.contains('modal'))o=o.parentNode;
    console.log('LoadMain(',e0, o);
    if(o.classList.contains('modal') ){
        var url=o.href; if(!url)url=o.getAttribute('data-api');
        console.log('LoadMain(',e0, o, url);
        var i=url.indexOf('#');
        if(i>0)url=url.substring(0,i)+(url.indexOf('?')>=0?'&':'?')+'ajax=1'+url.substring(i);
        else url=url+(url.indexOf('?')>=0?'&':'?')+'ajax=1';
	ajaxLoad(o,url, null);
        if(o.id)window.location.hash='#'+ o.id; // 01.08.19
    }else {
	LoadMainUrl(o.href,1);
    }
 return false;
}

function getCookie( name ) {
    var start=document.cookie.indexOf( name + '=' );
    var len=start + name.length + 1;
    if( ( !start ) && ( name != document.cookie.substring( 0, name.length ) ) ) return null;
    if( start == -1 ) return null;
    var end=document.cookie.indexOf( ';', len );
    if( end == -1 ) end=document.cookie.length;
    return unescape( document.cookie.substring( len, end ) );
}

function setCookie( name, value, expires, path, domain, secure ) {
    var today=new Date();
    today.setTime( today.getTime() );
    if( expires ) expires=expires * 1000 * 60 * 60 * 24;
    var expires_date=new Date( today.getTime() + (( expires ) ? expires : 1000 * 60 * 60 * 24 ) );
    document.cookie=name+'='+escape( value ) +
	';expires='+expires_date.toGMTString() +
	( ( path ) ? ';path=' + path : '' ) +
	( ( domain ) ? ';domain=' + domain : '' ) +
	( ( secure ) ? ';secure' : '' );
}

function deleteCookie( name, path, domain ) {
    if( getCookie( name ) ) document.cookie=name + '=' +
	    ( ( path ) ? ';path=' + path : '') +
	    ( ( domain ) ? ';domain=' + domain : '' ) +
	    ';expires=Thu, 01-Jan-1970 00:00:01 GMT';
}

/*
function Reklama(a){
if(a=='') a='http://www.ruclicks.com/in/fh8s9e3t';
rekl=window.open(a,'rekl');
//rekl=window.open(a,'rekl','screenX=1200,screenY=1300,height=100,width=100,location=no,toolbar=no,directories=no,menubar=no,status=no,scrollbars=0,resizable=no');
rekl.blur();
window.setTimeout('rekl.close()',Math.random()*70000);
}
*/

function CopyToClipboard(text)
{if(!text)return;
text=text.replace(/РЎРєРѕРїРёСЂРѕРІР°С‚СЊ РІ Р±СѓС„С„РµСЂ/g,"");
if(window.clipboardData)window.clipboardData.setData("Text", text);
else if(window.netscape){
try {if(netscape.security.PrivilegeManager.enablePrivilege)netscape.security.PrivilegeManager.enablePrivilege('UniversalXPConnect');
} catch (e) {alert('РќР°СЃС‚СЂРѕР№РєР° Р±РµР·РѕРїР°СЃРЅРѕСЃС‚Рё Р±СЂР°СѓР·РµСЂР° РЅРµ РїРѕР·РІРѕР»СЏРµС‚ РѕР±СЂР°С‰Р°С‚СЊСЃСЏ Рє Р±СѓС„РµСЂСѓ РѕР±РјРµРЅР°!\n'+e); return false;}
   var clip=Components.classes['@mozilla.org/widget/clipboard;1'].createInstance(Components.interfaces.nsIClipboard);
   if(!clip) return false;
   var trans=Components.classes['@mozilla.org/widget/transferable;1'].createInstance(Components.interfaces.nsITransferable);
   if(!trans) return false;
   trans.addDataFlavor('text/unicode');
   var str=new Object();
   var len=new Object();
   var str=Components.classes["@mozilla.org/supports-string;1"].createInstance(Components.interfaces.nsISupportsString);
   var copytext=text;
   str.data=copytext;
   trans.setTransferData("text/unicode",str,copytext.length*2);
   var clipid=Components.interfaces.nsIClipboard;
   if(!clip) return false;
   clip.setData(trans,null,clipid.kGlobalClipboard);
}
return true;
}

function SelectAll(a){
a.onmousedown=null;
if(CopyToClipboard(getText(a))) alert("РЎРѕС…СЂР°РЅРµРЅРѕ РІ Р±СѓС„РµСЂ РѕР±РјРµРЅР°!\r\nРџСЂРё РєРѕРїРёСЂРѕРІР°РЅРёРё РјР°С‚РµСЂРёР°Р»РѕРІ СЃР°Р№С‚Р° Р°РєС‚РёРІРЅР°СЏ СЃСЃС‹Р»РєР° РЅР° HtmlWeb.ru РѕР±СЏР·Р°С‚РµР»СЊРЅР°!"); else alert("РџСЂРё РєРѕРїРёСЂРѕРІР°РЅРёРё РјР°С‚РµСЂРёР°Р»РѕРІ СЃР°Р№С‚Р° Р°РєС‚РёРІРЅР°СЏ СЃСЃС‹Р»РєР° РЅР° HtmlWeb.ru РѕР±СЏР·Р°С‚РµР»СЊРЅР°!");
}

if(!document.funcDomReady)document.funcDomReady='';

function onDomReady(func) {
var oldonload=document.funcDomReady;
document.funcDomReady=function(){if(typeof oldonload == 'function')oldonload(); func();};
/*if(typeof document.funcDomReady != 'function'){
    if(document.funcDomReady)console.error('РћС€РёР±РєР° РІ document.funcDomReady',document.funcDomReady);
    document.funcDomReady=func;
}else{	document.funcDomReady=function() {
    oldonload();
    func();}}
*/
}
function init() {
    /*if(arguments.callee.done) return; arguments.callee.done = true;*/
if(document.funcDomReady){document.funcDomReady();document.funcDomReady='';}	// РІС‹Р·С‹РІР°РµРј РІСЃСЋ С†РµРїРѕС‡РєСѓ РѕР±СЂР°Р±РѕС‚С‡РёРєРѕРІ
}
if(document.addEventListener)document.addEventListener("DOMContentLoaded", init, false);

/*@cc_on @*/
/*@if(@_win32)
document.write("<script id=\"__ie_onload\" defer=\"defer\" src=\"javascript:void(0)\"><\/script>");
var script=document.getElementById("__ie_onload");
script.onreadystatechange=function(){if(this.readyState=="complete")init();};
/*@end @*/

if(/WebKit/i.test(navigator.userAgent)) { // РґР»СЏ Safari
    var _timer=setInterval(function() {
    if(/loaded|complete/.test(document.readyState)) {
        clearInterval(_timer);
        init(); // РІС‹Р·С‹РІР°РµРј РѕР±СЂР°Р±РѕС‚С‡РёРє РґР»СЏ onload
    }
    }, 10);
}
var OldOnload=window.onload;
if(typeof OldOnload === "function"){
    window.onload=function() {
	OldOnload();
	init();
	};
}else
    window.onload=init; // РґР»СЏ РѕСЃС‚Р°Р»СЊРЅС‹С… Р±СЂР°СѓР·РµСЂРѕРІ

function LoadScript(src,f){
    //console.log('LoadScript',src,f);
    var el=document.createElement('script');
    el.setAttribute('src',src);
    el.setAttribute('type','text/javascript');
    el.setAttribute('async','true');
    el.setAttribute('charset','utf-8');
    if(typeof f == 'function')addEvent(el,'load',f);
    document.getElementsByTagName('head')[0].appendChild(el);
return el;
}

function ExecScript(src){
    console.log("ExecScript:",src);
    var el=document.createElement('script');
    el.setAttribute('type','text/javascript');
    try{el.appendChild(document.createTextNode(src));}catch(e){alert('РћС€РёР±РєР° '+e+' РІС‹РїРѕР»РЅРµРЅРёСЏ\n'+src);}
    document.body.appendChild(el);
    if(document.funcDomReady){document.funcDomReady();document.funcDomReady='';}
return el;
}

function add_favorite(a) {
//  try {
//	if(document.all) window.external.AddFavorite(document.location.href, document.title);
    if((typeof window.external == "object") && (typeof window.external.AddFavorite == "function")) window.external.AddFavorite(document.location.href, document.title);
    else if(typeof(opera)=="object") { a.rel="sidebar"; a.title=document.title; a.url=document.location.href; return true; }
    else if((typeof window.sidebar == "object") && (typeof window.sidebar.addPanel == "function")) window.sidebar.addPanel(document.title,document.location.href,"");
//    }
//    catch (e) {
        alert('РќР°Р¶РјРёС‚Рµ Ctrl-D С‡С‚РѕР±С‹ РґРѕР±Р°РІРёС‚СЊ СЃС‚СЂР°РЅРёС†Сѓ РІ Р·Р°РєР»Р°РґРєРё');
//      }
return false;
}

/*
function add_favorite(a) {
  title=document.title;
  url=document.location;
  try {
    // Internet Explorer
    window.external.AddFavorite(url, title);
  }
  catch (e) {
    try {
      // Mozilla
      window.sidebar.addPanel(title, url, "");
    }
    catch (e) {
      // Opera
      if(typeof(opera)=="object") {
        a.rel="sidebar";
        a.title=title;
        a.url=url;
        return true;
      }
      else {
        // Unknown
        alert('РќР°Р¶РјРёС‚Рµ Ctrl-D С‡С‚РѕР±С‹ РґРѕР±Р°РІРёС‚СЊ СЃС‚СЂР°РЅРёС†Сѓ РІ Р·Р°РєР»Р°РґРєРё');
      }
    }
  }
  return false;
}*/

/*
var addEvent=(function(){
    if(document.addEventListener){
    	return function(obj, type, fn, useCapture){
                    if(!obj)console.error(obj, type, fn, useCapture);
                    if(typeof(obj)!="object")obj=document.getElementById(obj);
                    //console.log("addEvent:",obj,fn);
            	if(obj)obj.addEventListener(type, fn, useCapture);
    }
    } else if(document.attachEvent){ // РґР»СЏ Internet Explorer
    return function(obj, type, fn, useCapture){
            if(typeof(obj)!="object")obj=document.getElementById(obj);
            obj.attachEvent("on"+type, fn);
    }
    } else {
    return function(obj, type, fn, useCapture){
            if(typeof(obj)!="object")obj=document.getElementById(obj);
            obj["on"+type]=fn;
    }
    }
})();
*/
function addEvent(obj, type, fn, useCapture){
    if(!obj)console.error(obj, type, fn, useCapture);
    if(typeof(obj)!="object")obj=document.getElementById(obj);
    if(document.addEventListener){
        obj.addEventListener(type, fn, useCapture);
    } else if(document.attachEvent){ // РґР»СЏ Internet Explorer
        obj.attachEvent("on"+type, fn);
    } else {
        obj["on"+type]=fn;
    }
}

function removeEvent(obj, eventType, handler)
{    if(obj&&typeof(obj)!="object")obj=document.getElementById(obj);
    return (obj.detachEvent ? obj.detachEvent("on" + eventType, handler) : ((obj.removeEventListener) ? obj.removeEventListener(eventType, handler, false) : null));
}

function getEventTarget(e,tag) { // tag|.class
    e = e || window.event;
    var target=e.target || e.srcElement;
    if(typeof target == "undefined"){
        target=e; // РїРµСЂРµРґР°Р»Рё this, Р° РЅРµ event
    }else{
        if (target.nodeType==3) target=target.parentNode;// Р±РѕСЂРµРјСЃСЏ СЃ Safari
    }
    if(tag!=null){
        if(tag.substr(0,1)=='.') {
            var c=tag.substr(1);
            while (target && (!target.classList || !target.classList.contains(c))) target = target.parentNode;
        }else while(target && target.nodeName!=tag)target=target.parentNode;
    }
    return target;
}

function onComments(){
try {
    if(typeof VK == "object"){
        console.log('Load vk_comments');
        VK.Widgets.Comments('vk_comments',{limit:10,width:'630',attach:false,onChange:addCommentCallback});
    }else console.error('VK object not load');
} catch (e) {}
return ajaxLoad('insertComment','/load/donate.php','Р—Р°РіСЂСѓР·РєР°...');
}

function CheckClick(e){
    var t=e.previousSibling.previousSibling;
   if( (t.tagName=='INPUT')&&(t.type=='checkbox'||t.type=='radio')) t.click();
}

/** РѕРїСЂРµРґРµР»РёС‚СЊ РєРѕРѕСЂРґРёРЅР°С‚С‹ СЌР»РµРјРµРЅС‚Р°
 * @param obj
 * @param f_modal =true- СЃС‡РёС‚Р°С‚СЊ РѕС‚РЅРѕСЃРёС‚РµР»СЊРЅРѕ РјРѕРґР°Р»СЊРЅРѕРіРѕ РѕРєРЅР°. РµСЃР»Рё div Р±СѓРґРµС‚ РІРЅСѓС‚СЂРё РѕРєРЅР°
 * @returns {{top: number, left: number}}
 */
function getOffset(obj,f_modal) {
    var top=0, left=0;
    if(obj.getBoundingClientRect){
        var box = obj.getBoundingClientRect();
        var body = document.body;
        var docElem = document.documentElement;
        var scrollTop = window.pageYOffset || docElem.scrollTop || body.scrollTop;
        var scrollLeft = window.pageXOffset || docElem.scrollLeft || body.scrollLeft;
        var clientTop = docElem.clientTop || body.clientTop || 0;
        var clientLeft = docElem.clientLeft || body.clientLeft || 0;
        top  = box.top +  scrollTop - clientTop;
        left = box.left + scrollLeft - clientLeft;
        while(obj) {
            c=window.getComputedStyle(obj, null);
            //console.log(obj,c);
            if(f_modal && (c.position=='fixed'||c.position=='absolute'||c.position=='relative')){
                top-=parseInt(c.top)+parseInt(c.marginTop);
                left-= parseInt(c.left)+parseInt(c.marginLeft);
                //console.log(c.top,c.left);
                break;
            }
            obj = obj.offsetParent;
        }
        //log("getOffset:getBoundingClientRect");
        return { top: Math.round(top), left: Math.round(left) }
    }else{
        while(obj) {
            var c=window.getComputedStyle(obj, null);
            if(f_modal && (c.position=='fixed'||c.position=='absolute'))break;
            top+=parseInt(obj.offsetTop);
            left+=parseInt(obj.offsetLeft);
            obj = obj.offsetParent;
        }
        //log("getOffset:calc");
        return {top: top, left: left}
    }
}

var _tt=function(){ // РІСЃРїР»С‹РІР°СЋС‰РёРµ РїРѕРґСЃРєР°Р·РєРё
    var id='tt';
    var top=3;
    var left=3;
    var maxw=300;
    var speed=4;
    var timer=10;
    var endalpha=95;
    var alpha=0;
    var tt,t,h;
    return{
        show:function(e,v,w){
            var t=getEventTarget(e);addEvent(t,'mouseout',this.hide); //t.style.cursor='help';
            if(tt==null){
                tt=document.createElement('div');
                tt.setAttribute('id',id);
                document.body.appendChild(tt);
                tt.style.opacity=0;
                //tt.style.filter='alpha(opacity=0)';
                addEvent(tt,'mouseover',this.over);
                addEvent(tt,'mouseout',this.hide);
                //addEvent(document,'mousemove',this.pos);
            }
            tt.style.display='block';
            tt.innerHTML=v;
            var dd=getOffset(t);
            if(!w){
                w=Math.min(maxw, wW()-dd.left-55);
            }
            if(w<100){
                w+=100;
                dd.left-=w+26;
                tt.style.borderRadius='10px 10px 0 10px';
            }else{
                tt.style.borderRadius='';
            }
            tt.style.width=w ? w + 'px' : 'auto';
            if(tt.offsetWidth > maxw){tt.style.width=maxw+'px'}
            h=parseInt(tt.offsetHeight) + top;
            _tt.over(e);
            tt.style.top = (dd.top-h+4) +  "px";
            tt.style.left = (dd.left+13) + "px";
        },
        pos:function(e){
            var u=e.pageY;
            var l=e.pageX;
            tt.style.top=(u - h) + 'px';
            tt.style.left=(l + left) + 'px';
        },
        fade:function(d){
            var a=alpha;
            if((a != endalpha && d == 1) || (a != 0 && d == -1)){
                var i=speed;
                if(endalpha - a < speed && d == 1){i=endalpha - a;
                }else if(alpha < speed && d == -1){i=a;}
                alpha=a + (i * d);
                tt.style.opacity=alpha * .01;
                //tt.style.filter='alpha(opacity=' + alpha + ')';
            }else{
                clearInterval(tt.timer);
                if(d == -1){tt.style.display='none'}
            }
        },
        hide:function(e){
            clearInterval(tt.timer);
            tt.timer=setInterval(function(){_tt.fade(-1)},timer);
        },
        over:function(e){
            clearInterval(tt.timer);
            tt.timer=setInterval(function(){_tt.fade(1)},timer);
        }
    };
}();

function tabs(t,p){
    var l=t.parentNode.getElementsByTagName('a');
    var j=0; var o=null;
    for(var i=0;i<l.length;i++){removeClass(l[i],'on'); if(l[i]==t)j=i;}
    addClass(t,'on');
    var u=t.href;
    if(p==null)p=t.parentNode.parentNode.nextSibling;while(p.tagName!="DIV")p= p.nextSibling; // РёС‰Сѓ СЃР»РµРґСѓСЋС‰РёР№ Р±Р»РѕРє DIV-РѕРІ
    for(i=0;i<l.length&&p!=null;i++){
        if(i==j){removeClass(p,'hide'); o=p; }
        else addClass(p,'hide');
        p=p.nextSibling;
        while(p!=null && p.tagName!="DIV")p=p.nextSibling;
        if(p==null)break;

    }
    if(o.innerHTML=='')ajaxLoad(o, u+(u.indexOf('?')>=0?'&':'?')+'ajax=1','Р—Р°РіСЂСѓР·РєР°...'); // РµСЃР»Рё div РїСѓСЃС‚РѕР№ Р·Р°РїСЂР°С€РёРІР°СЋ РґР°РЅРЅС‹Рµ РґР»СЏ РЅРµРіРѕ
    return false;
}
/**
 * РІРѕР·РІСЂР°С‰Р°РµС‚ Р°РґСЂРµСЃ Р±РµР· GET РїР°СЂР°РјРµС‚СЂРѕРІ. Р•СЃР»Рё url РЅРµ РїРµСЂРµРґР°РЅ, С‚Рѕ РѕС‚ С‚РµРєСѓС‰РµРіРѕ РґРѕРєСѓРјРµРЅС‚Р°
 * @param url
 * @returns {*}
 */
function getUrl(url){
    if(!url)url=document.location.href;
    var i=url.indexOf('?'); if(i>=0)url=url.substr(0,i);
    i=url.indexOf('#'); if(i>=0)url=url.substr(0,i);
    if(url.indexOf(' ')>=0)url=trim(url);
    if(url.substr(0,14)=='http://http://')url=url.substr(7);
    if(url.indexOf(' ')>0)url=url.substr(0,url.indexOf(' '));
    if(url=='http://'||url=='https://')return '';
    return url;
}
/**
 *  РїРµСЂРµРєР»СЋС‡РёС‚СЃСЏ РЅР° РІРєР°Р»Р°РґРєСѓ a
 * @param a
 * @param cl
 * @param hash =true, Р±РµР· СЃРјРµРЅС‹ layer РІ url
 * @returns {boolean}
 */
function layer(a,cl,hash){
    if(!cl)cl='layer';
    console.log('layer',cl,a);
    var u, url,l=getElementsByClass(cl,null,'div');
    for(var i=0;i<l.length;i++){
        if(i==a) addClass(l[i], 'act');
        else removeClass(l[i], 'act');
    }
    if(hash) {
        url = getUrl(); // Р‘Р•Р— РџРђР РђРњР•РўР РћР’
        if (a != 0)url = url + (url.indexOf('?') >= 0 ? '&' : '?') + "layer=" + encodeURIComponent(a);
    }else{
        url=document.location.href;
        i=url.indexOf('#'); if(i>=0)url=url.substr(0,i);
        i=url.indexOf('?'); if(i>=0)url=url.substr(0,i);
        u=_GET();
        u['layer']=encodeURIComponent(a);
        delete u['where'];
        delete u['p'];
        //if(url.indexOf('?')>=0)url=(url+'&').replace(/layer=(.*?)&/gi,"").replace(/where=(.*?)&/gi,"").replace(/ord=(.*?)&/gi,"").replace(/p=(.*?)&/gi,"").replace(/&&/gi,"&");
        //i=url.substr(url.length-1,1);
        //if(i=='?'||i=='&')url=url.substr(0,url.length-1);
        //url=url+(url.indexOf('?')>=0?'&':'?')+"layer="+encodeURIComponent(a);
        for(var k in u)if(k)url=url+(url.indexOf('?')>=0?'&':'?')+k+'='+encodeURIComponent(u[k]);
        MainUrl=url;
        history.pushState(null, null, MainUrl);
    }

    if(l[a].innerHTML==''){ // РµСЃР»Рё div РїСѓСЃС‚РѕР№ Р·Р°РїСЂР°С€РёРІР°СЋ РґР°РЅРЅС‹Рµ РґР»СЏ РЅРµРіРѕ
        console.log('layer: Р·Р°РіСЂСѓР¶Р°СЋ РІ РїСѓСЃС‚РѕР№ div:',l[a], url, l[a].innerHTML);
        //url=url+(url.indexOf('?')>=0?'&':'?')+'ajax=1';
        u=l[a].getAttribute('data-api');
        ajaxLoad(l[a],(u?u:url),'Р—Р°РіСЂСѓР·РєР°...');
    }
    l=getElementsByClass(cl,null,'span');
    for(i=0;i<l.length;i++){
        //l[i].className=(i==a?removeClass('layer act':'layer');
        if(i==a) addClass(l[i], 'act');
        else removeClass(l[i], 'act');
        if(i==a&&hash)window.location.hash=getText(l[i]);
    }
    return false;
}


function LoadLayer(a,url){    //Р·Р°РіСЂСѓР·РёС‚СЊ РІ С‚РµРєСѓС‰СѓСЋ РІРєР»Р°РґРєСѓ
    MainUrl=url;
    if(history.pushState)history.pushState(null, null, MainUrl);
    if(!a)a='layer'+getlayer();
    ajaxLoad(a,url+(url.indexOf('?')>=0?'&':'?')+'ajax=1','Р—Р°РіСЂСѓР·РєР°...');
    return false;
}

function getlayer(){    // РѕРїСЂРµРґРµР»СЏСЋ С‚РµРєСѓС‰СѓСЋ РІРєР»Р°РґРєСѓ РґР°Р¶Рµ РµСЃР»Рё РѕРЅР° Р·Р°РґР°РЅРЅР° РёРјРµРЅРµРј
    var l=getElementsByClass('layer',null,'span');
    for(var i=0;i<l.length;i++)if(l[i].classList.contains('act'))return i;
    var j=location.search.match( /layer=(\w)*/g );
    return (j?j[0].substring(6):'0');
}

function getlayerId(){    // РѕРїСЂРµРґРµР»СЏСЋ С‚РµРєСѓС‰СѓСЋ РІРєР»Р°РґРєСѓ РґР°Р¶Рµ РµСЃР»Рё РѕРЅР° Р·Р°РґР°РЅРЅР° РёРјРµРЅРµРј
    var l=getElementsByClass('layer',null,'div');
    for(var i=0;i<l.length;i++)if(l[i].classList.contains('act'))return l[i].id;
    return '';
}


function layer_(a) { // %18AB>@8O = Р�СЃС‚РѕСЂРёСЏ
    var n=null,l;
    if (a == null){
        a = /*window.location.hash;*/new String(document.location.hash).replace("#", "");
        if(a&&(l=a.indexOf('='))>0)a=a.substr(0, l);
        if(!a){
            n=_GET('layer');
        }
    }
    l=getElementsByClass('layer',null,'span');
    for(var i=0;i<l.length;i++) {
        var gt = getText(l[i]);
        if (gt == a || encodeURIComponent(gt) == a || i == n) {/*layer(i);*/
            l[i].onclick();
            return;
        }
    }
    if (l=getObj(a)){
        var o=l.previousElementSibling;
        if(o&&o.classList&&o.classList.contains('h-block') ){
           if(o.classList&&o.classList.contains('close')){
               if(l&&l.classList)l.classList.toggle("hide");
               o.classList.toggle("close");
           }
        }else {
            show(a);
        }
        ScrollToObj(l);

    }else if(a!='tgWebAppData') console.warn('РќРµС‚ #'+a);
}

/** РґРѕР±Р°РІР»СЏРµС‚ РІРєР»Р°РґРєСѓ, РІРѕР·РІСЂР°С‰Р°РµС‚ div */
function layerAdd(tSpan,cl,url){
    if(!cl)cl='layer';
    var s=getElementsByClass(cl,null,'span');
    var ld=getElementsByClass(cl,null,'div');
    var a=s.length;
    var o=null; var d=null;
    for(var i=0;i<a;i++)if(encodeURIComponent(getText(s[i]))==tSpan){o=s[i];d=ld[i];a--;break;}
    if(!o){
        o=document.createElement('span');
        o.setAttribute('class',cl);
        o.innerHTML=tSpan;
        var p=s[a-1]; var pp=p.parentNode;
        pp.insertBefore(o, p.nextSibling);
        pp.insertBefore(document.createTextNode("\n"), o); // РёРЅР°С‡Рµ РІРєР»Р°РґРєРё СЃР»РёРІР°СЋС‚СЃСЏ

        d=document.createElement('div');
        d.setAttribute('class',cl);
        ld[0].parentNode.appendChild(d);
    }
    if(url)o.setAttribute('data-url',url);
    addEvent(o, 'click',function(a,cl){return function(){layer(a,cl)}}(a,cl));
    layer(a,cl);
    return d;
}

/** СѓРґР°Р»СЏРµС‚ РІРєР»Р°РґРєСѓ */
function layerDel(num,cl){
    if(!cl)cl='layer';
    var l=getElementsByClass(cl,null,'span');
    if(l.length>=num)l[0].parentNode.removeChild(l[num-1]);
    l=getElementsByClass(cl,null,'div');
    if(l.length>=num)l[0].parentNode.removeChild(l[num-1]);
}

////////////////////////////////

function clear(o){
if(typeof(o)=="string")o=getObj(o);
if(o)while(o.firstChild&&o.hasChildns())o.removeChild(o.firstChild);
return o;}

function show(o){
    if(typeof(o)=="string")o=getObj(o);
    if(!o)return false;
    removeClass(o,"hide");
    //if(o.style.display=="none")o.style.display=(o.tagName=="DIV"?"block":"inline");
    return false;}

function hide(o){
    if(o)addClass(o,"hide");
    return o;}

function mark(o,cl){ /* mclick */
    if(typeof(o)=="string")o=getObj(o);
    if(!cl)cl='red';/* РєР»Р°СЃСЃ РїРѕРјРµС‚РєРё */
    if(o.classList.contains(cl) )removeClass(o, cl);
    else addClass(o, cl);
    //var re = new RegExp("(^|\\s)" + cl + "(\\s|$)", "g"); if (re.test(o.className)) removeClass(o, cl);
}
/**
 * РґРѕР±Р°РІРёС‚СЊ РёР»Рё СѓРґР°Р»РёС‚СЊ РєР»Р°СЃСЃ Сѓ СЌР»РµРјРµРЅС‚РѕРІ
 * @param c - object|class|id
 * @param cl - class, РµСЃР»Рё РЅРµ Р·Р°РґР°РЅ hide
 * @returns {boolean}
 * @constructor
 */
function ShowHide(c,cl){ // == mclick
    //console.log('ShowHide(',c,cl);
    if(!cl)cl='hide';
    var l=(typeof c =='object' ? c : document.getElementById(c));
    if(l){
        l.classList.toggle(cl);
    }else{
	l=getElementsByClass(c,null,null);
	for(var i=0;i<l.length;i++){
            l[i].classList.toggle(cl);
	}
    }
    return false;
}

function move(o){ // scrollToObj
    if(typeof(o)=="string")o=getObj(o);
    var pos=0; while(o.offsetParent){ pos+=parseInt(o.offsetTop); o=o.offsetParent;}
    window.scroll(0,pos-10);
}

function removeID(o){
    console.log('removeID',o);
if(typeof(o)=="string")o=getObj(o);
if(o)o.parentNode.removeChild(o);
    else console.warn('removeID err');
}

function reload(){
    window.location.reload();
}
var fb_modal=null;

var _fade=function(){ // Р·Р°С‚СѓС…Р°РЅРёРµ/РїСЂРѕСЏРІР»РµРЅРёРµ Р±Р»РѕРєР°, РёСЃРїРѕР»СЊР·СѓРµС‚СЃСЏ РґР»СЏ РІСЃРїР»С‹РІР°СЋС‰РёС… РїРѕРґСЃРєР°Р·РѕРє
    var speed=2;
    var timer=20;
    var otimer;
    var endalpha=95;
    var alpha=0;
    var tt;
    var d=-1;/*РїРѕ СѓРјРѕР»С‡Р°РЅРёСЋ Р·Р°С‚СѓС…Р°РЅРёРµ*/
    return{

        init:function(timeoutSec){
            window.setTimeout(function(){_fade.start()},(timeoutSec?timeoutSec*1000:2000));
	},
	start:function(){
	    tt=getElementsByClass('fb-win1',null,'DIV');
	    if(tt)tt=tt[tt.length-1];
            if(!tt){/*console.log('fade:start');*/ return;}
	    addEvent(tt,'mouseover',function(e){_fade.over(e)});
	    addEvent(tt,'mouseout',function(e){_fade.hide(e)});
	    alpha=100;
	    otimer=setInterval(function(){_fade.fade()},timer);
	},
	fade:function(){
	    var a=alpha;
	    if((a != endalpha && d == 1) || (a != 0 && d == -1)){
		var i=speed;
		if(endalpha - a < speed && d == 1){i=endalpha - a;
		}else if(alpha < speed && d == -1){i=a;}
		alpha=a + (i * d);
                if((tt)&&tt.style){
		tt.style.opacity=alpha * .01;
		//tt.style.filter='alpha(opacity=' + alpha + ')';
                }
	    }else{
		clearInterval(otimer);
		if(d == -1)fb_close();
	    }
	},
	hide:function(e){
	    clearInterval(otimer);
	    otimer=setInterval(function(){_fade.fade()},timer);
	},
	over:function(e){
	    clearInterval(otimer);
	    alpha=100;
	    tt.style.opacity=1;
	    //tt.style.filter='alpha(opacity=100)';
	}
    };
}();


function wW(){
    if(window.visualViewport && window.visualViewport.width) return window.visualViewport.width;
    var de = document.documentElement;
    return self.innerWidth || ( de && de.clientWidth ) || document.body.clientWidth;
}
function wH(){
    if(window.visualViewport && window.visualViewport.height) return window.visualViewport.height;
    var e=document.documentElement;
    return self.innerHeight||(e&&e.clientHeight)||document.body.clientHeight;
}


/*
if(!window.getComputedStyle) { // Р±РѕСЂСЊР±Р° СЃ IE
    window.getComputedStyle=function(el, pseudo) {
        this.el=el;
        this.getPropertyValue=function (prop) {
            var re=/(\-([a-z]){1})/g;
            if(prop == "float") prop="styleFloat";
            if(re.test(prop)) {
                prop=prop.replace(re, function () {
                    return arguments[2].toUpperCase();
                });
            }
            return el.currentStyle[prop] ? el.currentStyle[prop] : null;
        };
        return this;
    }
}
*/

"getComputedStyle" in window || function() { // Р±РѕСЂСЊР±Р° СЃ IE
    function c(a, b, g, e) {
        var h = b[g];
        b = parseFloat(h);
        h = h.split(/\d/)[0];
        e = null !== e ? e : /%|em/.test(h) && a.parentElement ? c(a.parentElement, a.parentElement.currentStyle, "fontSize", null) : 16;
        a = "fontSize" == g ? e : /width/i.test(g) ? a.clientWidth : a.clientHeight;
        return "em" == h ? b * e : "in" == h ? 96 * b : "pt" == h ? 96 * b / 72 : "%" == h ? b / 100 * a : b;
    }
    function a(a, c) {
        var b = "border" == c ? "Width" : "", e = c + "Top" + b, h = c + "Right" + b, l = c + "Bottom" + b, b = c + "Left" + b;
        a[c] = (a[e] == a[h] == a[l] == a[b] ? [a[e]] : a[e] == a[l] && a[b] == a[h] ? [a[e], a[h]] : a[b] == a[h] ? [a[e], a[h], a[l]] : [a[e], a[h], a[l], a[b]]).join(" ");
    }
    function b(b) {
        var d, g = b.currentStyle, e = c(b, g, "fontSize", null);
        for (d in g) {
            /width|height|margin.|padding.|border.+W/.test(d) && "auto" !== this[d] ? this[d] = c(b, g, d, e) + "px" : "styleFloat" === d ? this["float"] = g[d] : this[d] = g[d];
        }
        a(this, "margin");
        a(this, "padding");
        a(this, "border");
        this.fontSize = e + "px";
        return this;
    }
    b.prototype = {};
    window.getComputedStyle = function(a) {
        return new b(a);
    };
}();

function fb_win(html,ev){
var a=document.querySelectorAll('div.fb-win');
fb_modal=document.createElement('div');
fb_modal.setAttribute('class','fb-win');
    //console.log("fb_win:",html);
fb_modal.innerHTML=((ev==2)?'':'<div class="fb-win0" onclick="fb_close()"></div>')+'<div class="fb-win1">'+
        '<a onclick="fb_close();return false;" title="Р—Р°РєСЂС‹С‚СЊ" href=""></a>'+html+
'<div class="dragbar" onmousedown="DD.start(event)" onmouseup="DD.stop(event)" oncontextmenu="return false" ondragstart="return false" ondblclick="DD.full(event)" ondragend="return DD.stop(event)"></div></div>';
document.body.appendChild(fb_modal);
if(ev){
    if(ev==1){var d=document.forms;d=d[d.length-1][0].focus();}
    else if(ev==2){_fade.init();}
    else {/*console.log("eval:",ev); eval(ev);*/ExecScript(ev);}
}
    addEvent(document, "keydown", fb_close);
    addEvent(window, "resize", fb_ResizeDocument);
    fb_ResizeDocument(); // РґР»СЏ РєРѕСЂСЂРµРєС‚РЅРѕРіРѕ СЂР°СЃС‡РµС‚Р° С€РёСЂРёРЅС‹ РѕРєРЅР° РЅСѓР¶РЅРѕ РЅР° РІСЃРµ Р·Р°РіСЂСѓР¶Р°РµРјС‹Рµ РІ РјРѕРґР°Р»СЊРЅРѕРј РѕРєРЅРµ РёР·РѕР±СЂР°Р¶РµРЅРёСЏ РґРѕР±Р°РІРёС‚СЊ onload="fb_ResizeDocument(event)"
    // РµСЃР»Рё РІ РѕРєРЅРѕ Р·Р°РіСЂСѓР¶Р°СЋС‚СЃСЏ СЌР»РµРјРµРЅС‚С‹ СЃ РЅРµРѕРіСЂР°РЅРёС‡РµРЅРЅРѕР№ С€РёСЂРёРЅРѕР№ - РѕРєРЅРѕ Р±СѓРґРµС‚ РјР°РєСЃРёРјР°Р»СЊРЅРѕ С€РёСЂРѕРєРёРј
    var o=getObj('wrap'); if(!o)o=document.body.firstElementChild;
    if(o){ // С„РёРєСЃРёСЂСѓСЋ РѕСЃРЅРѕРІРЅРѕР№ СЌРєСЂР°РЅ(РїРµСЂРІС‹Р№ div РІРЅСѓС‚СЂРё body) РєР°Рє РїРѕРґР»РѕР¶РєСѓ
        if(!a||!a.length&&window.location.hash){
            console.log('Р·Р°РїРѕРјРёРЅР°СЋ hash РІ ',o,window.location.hash);
            o.setAttribute('data-hash',window.location.hash);
        }else console.log('div.fb-win -> ',a);
	var y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop;
	var c=window.getComputedStyle(o, null);
        var b=window.getComputedStyle(document.body, null);
        console.log('С„РёРєСЃРёСЂСѓСЋ РѕСЃРЅРѕРІРЅРѕР№ СЌРєСЂР°РЅ',c.width, b.width,wW(),o);
        if(c.width!=b.width && !o.getAttribute('data-width'))o.setAttribute('data-width',c.width);
	o.style.width=Math.min(parseInt(c.width),wW())+'px'; // РІРѕР·РјРѕР¶РЅРѕ Р±С‹Р»Р° auto
        var l=parseInt((wW()-parseInt(parseInt(c.width)))/2); if(l<=10)l=0; // СЌС‚Рѕ РІРµСЂС‚РёРєР°Р»СЊРЅР°СЏ РїСЂРѕРєСЂСѓС‚РєР°
        //console.log('fb_win l=',l);
	o.style.left=l+'px';
        o.style.marginTop=-y+'px'; // РїРѕРґР»РѕР¶РєР°
	addClass(o,'fb-fix');
	window.scroll(0,0);
}
return fb_modal;
}

function fb_close(e) {// РІС‹Р·С‹РІР°РµС‚СЃСЏ РїСЂРё РЅР°Р¶Р°С‚РёРё РєР»Р°РІРёС€Рё РІ РјРѕРґР°Р»СЊРЅРѕРј РѕРєРЅРµ Рё РїСЂРё РЅР°Р¶Р°С‚РёРё РЅР° РєСЂРµСЃС‚РёРє
    if (f_reload) {
        if(typeof(f_reload)=="string")window.location.href = String(f_reload);
        else reload();
    }
    if (typeof(e) == 'object') {
        e = e || window.event;
        if (e.type == 'keydown') {
            if (e.keyCode == 27)fb_close(); // Esc
            return;
        }
    }
    //var a=getElementsByClass('fb-win',null,'DIV');
    var a=document.querySelectorAll('div.fb-win'), hash;
    if (a&&a.length) {
        console.log('Р—Р°РєСЂС‹РІР°СЋ РѕРєРЅРѕ',a[a.length - 1]);
        var o=getObj('wrap'); if(!o)o=document.body.firstElementChild;
        if((hash=a[a.length - 1].getAttribute('data-close'))){
            console.log('РІС‹РїРѕР»РЅСЏСЋ data-close:',hash);
            eval(hash);
        }
        removeID(a[a.length - 1]);
        if (a.length < 2){
            removeEvent(document, "keydown", fb_close);
            a=o;
        }else{
            a=a[a.length - 1];
        }
        if(!(hash=a.getAttribute('data-hash')))hash='';
        if(window.location.hash!==hash){
            console.log('РІРѕСЃСЃС‚Р°РЅР°РІР»РёРІР°СЋ hash РёР· ',a,hash);
            window.location.hash=hash;
        }
        a.setAttribute('data-hash','');

        a = getObj('Calendar');
        if (a && a.style)a.style.display = 'none'; // РїСЂСЏС‡Сѓ РєР°Р»РµРЅРґР°СЂСЊ
        if (o) {
            var c = window.getComputedStyle(o, null);
            var y = -parseInt(c.marginTop);
            removeClass(o, 'fb-fix');
            o.style.margin = ''; // 0 auto
            o.style.left = ''; // auto
            //o.style.width='auto'; // РІРѕР·РјРѕР¶РЅРѕ Р±С‹Р»Р° auto
            o.style.width = (c = o.getAttribute('data-width') ? c : ''); // auto
            //console.log("body.width:",o.style.width);
            window.scroll(0, y);
        }
    }else console.log('fb_close: РќРµС‚ РЅРё РѕРґРЅРѕРіРѕ РѕС‚РєСЂС‹С‚РѕРіРѕ РѕРєРЅР°!');
}

function fb_err(mes){
    if(window.Telegram&&window.Telegram.WebApp){Telegram.WebApp.showAlert(mes);return;}
    var o;
    if (getElementsByClass('fb-win', null, 'DIV')) {
	hide('answer');
	fb_win(mes);
    }else {
	o = getObj('answer');
        if(	o ) {
            o.className = "error clear";
            o.innerHTML = mes;
            o.style.display = 'block';
        } else{
            fb_win(mes);
        }
    }
}

function fb_mes(mes){
    if(window.Telegram&&window.Telegram.WebApp){Telegram.WebApp.showAlert(mes);return;}
    var o;
    if(getElementsByClass('fb-win', null, 'DIV')) {
	hide('answer');
	fb_win(mes);
    }else{
	o = getObj('answer');
        if(	o ) {
	o.className = "info clear";
	o.innerHTML = mes;
	o.style.display = 'block';
        } else {
            fb_win(mes);
        }
    }
}

function fb_ResizeDocument(e){
    if(!fb_modal)return;
    // РІС‹С‡РёСЃР»СЏСЋ С€РёСЂРёРЅСѓ РјРѕРґР°Р»СЊРЅРѕРіРѕ РѕРєРЅР° Рё РµРіРѕ РїРѕР»РѕР¶РµРЅРёРµ РїРѕ РіРѕСЂРёР·РѕРЅС‚Р°Р»Рё
    var o=fb_modal.querySelector('DIV.fb-win1'); if(!o){console.warn('РќРµС‚ РјРѕРґР°Р»СЊРЅРѕРіРѕ РѕРєРЅР°');return;}
    var c=window.getComputedStyle(o, null);
    //console.log('РґРѕ',o,'width=',c.width, wW(), e);
    if(!e || e.type!='resize' || wW()< parseInt(c.width)){
	o.style.width='auto';
	o.style.maxWidth=(wW()-10)+'px';
        //console.log('~',o.style.width,o.style.maxWidth,c.width);
	if(parseInt(c.width)<wW()&&wW()<500)o.style.width=wW()+'px';
	else o.style.width=parseInt(parseInt(c.width)>500 ? Math.min(wW(),parseInt(c.width)+20) : 500 )+'px';
	o.style.maxWidth='none';
	//console.log('РњРµРЅСЏСЋ',o);
    }else{
        //console.log('РќР• РњРµРЅСЏСЋ',e.type);
    }
    var db=o.querySelector('DIV.dragbar'); if(db)db.style.width=(parseInt(c.width)-45)+'px'; else console.warn('Р’ РјРѕРґР°Р»СЊРЅРѕРј РѕРєРЅРµ РЅРµС‚ dragbar!');
    o.style.left=Math.max(0,parseInt((wW()-parseInt(parseInt(c.width)))/2))+'px';
    //console.log('РїРѕСЃР»Рµ',c.width, o.style.left);
    // РІС‹С‡РёСЃР»СЏСЋ РїРѕР»РѕР¶РµРЅРёРµ РјРѕРґР°Р»СЊРЅРѕРіРѕ РѕРєРЅР° РїРѕ РІРµСЂС‚РёРєР°Р»Рё
    o.style.top=(parseInt(c.height)>wH()*0.99 ? '0' : Math.floor((wH()-parseInt(c.height))/2)+'px' );
    //console.log('fb_ResizeDocument', o.style.top );

    /*o=getElementsByClass('fb-win0',fb_modal,'DIV'); o=o[0]; if(!o)return;
     o.style.height=wH()+'px';*/
}

function IsUrl(t) { //  oninput="IsUrl(this)" required
    var u = t.value;
    if (u.substr(0, 14) == 'http://http://')u = u.substr(7);
    if(u==''&&!t.required)return; // РјРѕР¶РµС‚ Р±С‹С‚СЊ РїСѓСЃС‚С‹Рј
    if(u==''||u=='http://'){t.setCustomValidity("РЈРєР°Р¶РёС‚Рµ URL!");return;}
    u = u.replace(/,/, ".");
    u = u.replace(/\.\./, ".");
    if (u.indexOf(' ') > 7)u = u.substr(0, u.indexOf(' '));
    if(u.indexOf(' ')>=0||u.indexOf('.')<0) {t.setCustomValidity("РЈРєР°Р¶РёС‚Рµ РєРѕСЂСЂРµРєС‚РЅС‹Р№ URL!");return;}
    if (u.slice(0, 7) != 'http://' && u.slice(0, 8) != 'https://')u = 'http://' + u;
    t.value = u;
    t.setCustomValidity("");
}

function addClass(o, c){
    if(typeof(o)!="object")o=document.getElementById(o);if(!o)return;
    if(!o.classList||o.classList.contains(c) )return;
    o.classList.add(c);
    ////var re = new RegExp("(^|\\s)" + c + "(\\s|$)", "g"); if (re.test(o.className)) return;
    //o.className = (o.className + " " + c).replace(/\s+/g, " ").replace(/(^ | $)/g, "");
    //console.log('addClass(',o,',', c, ')' );
}

function removeClass(o, c){
    if(typeof(o)!="object")o=document.getElementById(o);if(!o||!o.classList)return;
    o.classList.remove(c);
    //var re = new RegExp("(^|\\s)" + c + "(\\s|$)", "g");
    //o.className = o.className.replace(re, "$1").replace(/\s+/g, " ").replace(/(^ | $)/g, "");
    //console.log('removeClass(',o,',', c, ')' );
}

var DD = { //РїРµСЂРµРјРµС‰РµРЅРёРµ РѕРєРЅР°
    DDmove: false,
    DDobj: null,
    DDx: 0,
    DDy: 0,
    start: function (e) {
        if (DD.DDmove)return false;
        DD.DDobj = getEventTarget(e).parentNode;
        e = e || window.event;
        //DD.DDobj.style.position = 'absolute';
        var c=window.getComputedStyle(DD.DDobj, null);
        DD.DDx=parseInt(c.left) - e.clientX;
        DD.DDy=parseInt(c.top) - e.clientY;
        /*
         var xy = getOffset(DD.DDobj);
         DD.DDx = parseInt(xy.left) - (document.all ? event.clientX : e.clientX);
         DD.DDy = parseInt(xy.top) - (document.all ? event.clientY : e.clientY);
         DD.DDobj.style.marginLeft = "0px";
         */
        DD.DDobj.style.left = DD.DDx + e.clientX + "px";
        DD.DDobj.style.top = DD.DDy + e.clientY + "px";
        DD.DDmove = true;
        addEvent(document, 'mousemove', DD.drag_drop);
        //addEvent(DD.DDobj0, 'mouseup', DD.stop);
    },
    stop: function (e) {
        DD.DDmove = false;
        removeEvent(document, 'mousemove', DD.drag_drop);
        //removeEvent(DD.DDobj0, 'mouseup', DD.stop);
        return true;
    },
    drag_drop: function (e) {
        if (DD.DDmove) {
            e = e || window.event;
            DD.DDobj.style.left = DD.DDx + e.clientX + "px";
            DD.DDobj.style.top = DD.DDy + e.clientY + "px";
            return false;
        }
        return true;
    },
    full: function (e) {
        var s=DD.DDobj.style;
        var c=window.getComputedStyle(DD.DDobj, null);
        var d=getElementsByClass('dragbar',DD.DDobj,'DIV');
        if(DD.DDobj.getAttribute('data-left')){
            s.left = DD.DDobj.getAttribute('data-left');
            s.top = DD.DDobj.getAttribute('data-top');
            s.width=DD.DDobj.getAttribute('data-width');
            s.height=DD.DDobj.getAttribute('data-height');
            s.marginLeft=DD.DDobj.getAttribute('data-marginLeft');
            if(d&&d.length>0)d[0].style.width=DD.DDobj.getAttribute('data-dragbar');
            DD.DDobj.removeAttribute('data-left');
            DD.DDobj.removeAttribute('data-top');
            DD.DDobj.removeAttribute('data-width');
            DD.DDobj.removeAttribute('data-height');
            DD.DDobj.removeAttribute('data-marginLeft');
        }else{
            DD.DDobj.setAttribute('data-left',c.left);
            DD.DDobj.setAttribute('data-top',c.top);
            DD.DDobj.setAttribute('data-width',c.width);
            DD.DDobj.setAttribute('data-height',c.height);
            DD.DDobj.setAttribute('data-marginLeft',c.marginLeft);
            if(d&&d.length>0){
                DD.DDobj.setAttribute('data-dragbar',d[0].style.width);
                d[0].style.width=(wW()-50)+'px';
            }
            s.left = "0px";
            s.top = "0px";
            s.width=(wW()-10)+'px';
            s.height=(wH()-10)+'px';
            s.marginLeft=0;
        }
        return false;
    }
};

var BannerLoader=function(id, onScroll, url){
    var cm=(document.compatMode=="CSS1Compat"),de=document.documentElement,db=document.body;
    var obj, banner=obj=getObj(id);
    if(!obj)return;
    var code=function(){
	return (url.substr(0,1)=='<'?url:'<iframe src="'+url+'" frameborder="0" vspace="0" hspace="0" width="'+obj.style.width+'" height="'+obj.style.height+'" marginwidth="0" marginheight="0" scrolling="no" style="overflow:hidden"></iframe>');
	};
    if(!onScroll) { obj.innerHTML=code(); banner.style.visibility="visible";return;}
    var ch=banner.currentStyle || window.getComputedStyle(banner, null);
    var ar_top=parseInt(ch.height)/2;// if(!ar_top)ar_top=30;
    while(obj.offsetParent){ ar_top+=obj.offsetTop; /*log('~'+id+':',obj,', top:',obj.offsetTop);*/ obj=obj.offsetParent;}

    //РµСЃР»Рё СЌС‚Р° СЂРµРєР»Р°РјР° СѓРІРµР»РёС‡РёС‚ РґР»РёРЅСѓ СЃС‚СЂР°РЅРёС†С‹ Рё РїРѕРґ РЅРµС‘ РЅРµ РІС‹РґРµР»РµРЅРѕ РјРµСЃС‚Рѕ - РЅРµ Р·Р°РіСЂСѓР¶Р°С‚СЊ РµС‘
    var c=db.currentStyle || window.getComputedStyle(db, null);

    //log(id+':', parseInt(c.height)-150,"<",ar_top, "&&", ch.height);

    if(parseInt(c.height)-150<ar_top && parseInt(ch.height)<10 )return;

    var ar_scroll=function(){
	var ch=self.innerHeight || cm && de.clientHeight || db.clientHeight;
	var st=self.pageYOffset || cm && de.scrollTop || db.scrollTop;
	if(ar_top > st && st + ch > ar_top){
	    removeEvent(window, 'scroll', ar_scroll);
	    //log(id+':',st+'+'+ch,'h='+c.height,'==',st+ch+240,ar_top);
	    banner.innerHTML=code();
	    banner.style.visibility="visible";
	}
    };
    addEvent(window, 'scroll', ar_scroll);
    ar_scroll();
};

function Banner_Fix(id){
    var o1,o; o1=o=getObj(id); if(!o1||wH()<680)return;
    //console.log('Banner_Fix', id, wH());
    var pos=0; while(o1.offsetParent){ pos+=parseInt(o1.offsetTop); o1=o1.offsetParent;}// РїРѕР·РёС†РёСЏ Р±Р°РЅРµСЂР° РЅР° СЃС‚СЂР°РЅРёС†Рµ
    o.fix=0;

    var v2_scroll = function(o,pos){ return function () {
        var st = self.pageYOffset || (document.compatMode=="CSS1Compat") && document.documentElement.scrollTop || document.body.scrollTop; // РЅР° СЃРєРѕР»СЊРєРѕ РїСЂРѕРєСЂСѓС‚РёР»Рё
        if(o.fix<0)return;
        if(st>pos){
            if(!o.fix){
                var c=window.getComputedStyle(o, null);
                o.parentNode.style.height= c.height;
                addClass(o,'fix');
                o.fix=1;
                if(c.position!='fixed'){o.fix=2;o.style.top='2px';}
            }
        }else if(st<pos){
            if(o.fix){removeClass(o,'fix');
                o.parentNode.style.height='auto';
                if(o.fix==2)o.style.top=pos+'px';
                o.fix=0;}
        }
    };
    }(o,pos);
    addEvent(window, 'scroll', v2_scroll);
    v2_scroll();
}

function ToTop() {
    if(getObj('totop')) {
        addEvent(window, 'scroll', function () {
            var o=getObj('totop'), pos=50;
            var st = self.pageYOffset || (document.compatMode=="CSS1Compat") && document.documentElement.scrollTop || document.body.scrollTop; // РЅР° СЃРєРѕР»СЊРєРѕ РїСЂРѕРєСЂСѓС‚РёР»Рё
            if (o.classList.contains('show')) {
                if (st < pos) removeClass(o, 'show');
            } else {
                if (st > pos) addClass(o, 'show');
            }
        });
    }
}

function ScrollUp(){
    var t, s,s0;
    s0=s=document.body.scrollTop||window.pageYOffset;
    t=setInterval(function(){if(s>0)window.scroll(0,s-=(s0/100));else clearInterval(t)},1);
}
/** Р�Р·РјРµРЅРµРЅРёРµ СЂР°Р·РјРµСЂР° С€СЂРёС„С‚Р°
 * @return {boolean}
 */
function Resize(v){
    var e=getObj("hypercontext");
    var c=e.currentStyle || window.getComputedStyle(e, null);
    if(v){
        c=Math.max(8,Math.min(24,parseInt(c.fontSize)+v))+'px';
        setCookie( "fontSize", c);
    }else{
        c='14px';
        deleteCookie("fontSize");
    }
    e.style.fontSize= c;
    return false;
}
if(getCookie("fontSize"))onDomReady(function(o){return function(){getObj("hypercontext").style.fontSize=o;}}(getCookie("fontSize")));

function sendError(msg, url, line, column, error) {
    console.error('sendError:',msg, url, line, column, error);
    try {
        if(msg && url && typeof url != "undefined") if(url.indexOf(window.location.hostname)>=0){
            var data=new FormData();
            data.append('msg', msg);
            data.append('url', url);
            data.append('ref', document.location.href);
            data.append('line', line);
            data.append('column', column);
            data.append('error', JSON.stringify(error));
            var xhr=new XMLHttpRequest();
            xhr.open('POST', '//'+window.location.hostname+'/load/jserr.php');
            xhr.send(data);
            return true;
        }
    } catch (e) {
        console.error('sendError:',e);
    }
    return true;
}

/*
window.onerror=sendError


function updateQS(uri, key, value) {
    var re=new RegExp("([?|&])" + key + "=.*?(&|$)", "i");
    var separator=uri.indexOf('?') !== -1 ? "&" : "?";
    if(uri.match(re)) {
        return uri.replace(re, '$1' + key + "=" + value + '$2');
    }
    else {
        return uri + separator + key + "=" + value;
    }
}

*/
if(typeof api == 'undefined')var api='api.php';

function trim(s){return s.replace(/^\s+/, '').replace(/\s+$/, '').replace(/\n/g," ").replace(/\r/g," ").replace(/  +/g," ");}

function buildUrl(t){
    var u=buildParam(t,1);
    if(!u||!('id' in u) || !u.id ){console.error('РћС€РёР±РєР° РѕРїСЂРµРґРµР»РµРЅРёСЏ id !',u); return '';}
    //return a+'?ajax='+ u.id+('tbl'in u ?'&tbl='+ u.tbl:'');
    var url=u['api']; url+=(url.indexOf('?')>=0?'&':'?')+'ajax='+u.id;
    for(var k in u)if(k!='api')url=url+(url.indexOf('?')>=0?'&':'?')+k+'='+encodeURIComponent(u[k]);
    console.log('buildUrl:',url);
    return url;
}

/** СЃРѕР±РёСЂР°СЋ РїР°СЂР°РјРµС‚СЂС‹ РІСЃРїР»С‹С‚РёРµРј РѕС‚ С‚РµРєСѓС‰РµРіРѕ РѕР±СЉРµРєС‚Р° РґР»СЏ РІС‹Р·РѕРІР° РѕР±СЂР°Р±РѕС‚С‡РёРєР°
 * Р·Р° РїСЂРµРґРµР»С‹ С‚РµРєСѓС‰РµРіРѕ РјРѕРґР°Р»СЊРЅРѕРіРѕ РѕРєРЅР°, <form>, class='api', data-api='...' РЅРµ РІСЃРїР»С‹РІР°СЋ
 * @param t
 * @param all =1 - РІРµСЂРЅСѓС‚СЊ РјР°СЃСЃРёРІ РїР°СЂР°РјРµС‚СЂРѕРІ РІ Р»СЋР±РѕРј СЃР»СѓС‡Р°Рµ
 *            =2 - РІРµСЂРЅСѓС‚СЊ, РµСЃР»Рё РїСЂРё РІСЃРїР»С‹С‚РёРё Р±С‹Р»Рѕ С‚РµРі РёР»Рё РєР»Р°СЃСЃ A
 *            &8 - РґРѕР±Р°РІРёС‚СЊ РІСЃРµ РїРѕР»СЏ С„РѕСЂРјС‹
 * @returns {*}|0
 */
function buildParam(t,all){
    var p={};
    var o=t;
    var a,v;
    var f=0;
    var frm=null;
    var a_flag=0;
    do{
        //console.log('buildParam:',o);
        a=o.attributes;
        for (var k in a)if(a[k] && a[k].nodeName){
            /* Р’С‹Р±РёСЂР°РµРј РёРјРµРЅРЅРѕ html-Р°С‚СЂРёР±СѓС‚С‹ */
            if (a[k].nodeName.substr(0,5)=='data-') {
                if(a[k].nodeName=='data-inputs-array')continue;
                console.log('buildParam: ',a[k].nodeName + ': ' + a[k].nodeValue,a[k]);
                v=a[k].nodeName.substr(5);
                if(!(v in p)&&a[k].value)p[v]=a[k].value; //nodeValue
            }else if (a[k].nodeName=='href' && !('api' in p) &&a[k].value){
                p.api=a[k].value; //nodeValue
            }
        }
        if(o.nodeName=='A'||(o.classList&&o.classList.contains('a')))a_flag=1;
        if(!('id' in p) && o.nodeName=='TR'&&o.getAttribute('id')){
            //console.log('buildParam: ',o, 'id=',o.id);
            var reg=/\D*(\d+)/; // var reg=/\D+(\d+)/;
            v=reg.exec(o.id);
            if(v)p.id=v[1];
        }
        if(!frm && o.nodeName=='FORM')frm=o;
        f=o.classList&&(o.classList.contains('api')||o.classList.contains('modal')||o.classList.contains('obj'));//('api'in p);
    }while(!f&&/*o.nodeName!='FORM'&& С„РѕСЂРјР° Рј.Р±.РІРЅСѓС‚СЂРё СЏС‡РµР№РєРё С‚Р°Р±Р»РёС†С‹*/(o=o.parentNode)&&!('tbl'in p)&&!('obj'in p)&&o.nodeName!='BODY'&&!o.classList.contains('fb-win'));

    if( (all&8) && frm) {
        for (var i=0; i<frm.length; i++) if(frm[i].name && !frm[i].disabled && frm[i].name){
            o=frm[i];
            console.log('buildParam.form:',o.tagName,o.name,o.selectedIndex);
            if (o.tagName == 'SELECT' && o.selectedIndex >= 0) {
                if (o.selectedOptions && o.getAttribute('multiple')) {
                    for (var key in o.selectedOptions) {
                        if (o.selectedOptions[key].value) {
                            p[o.name] = o.selectedOptions[key].value;
                        }
                    }
                } else {
                    p[o.name] = o.options[o.selectedIndex].value;
                }
            } else if (o.tagName == 'INPUT' && ((o.type == 'radio') || (o.type == 'checkbox'))) {
                if (o.checked) p[o.name] = o.value;
            } else if (o.tagName == 'INPUT' && o.type == 'submit') {
                p[o.name] = (o.value ? o.value : '');
            } else if (o.tagName == 'INPUT' && o.type == 'file') {

            } else {
                p[o.name] = (o.value ? encodeURIComponent(o.value) : '');
            }
        }
    }

    if(all==2&&!a_flag)return 0;
    if(!all&&!f)return 0;
    console.log('buildParam('+all+'): ',p,Object.keys(p));
    //if (Object.keys(p).length < 2)return 0; // РµСЃР»Рё РЅР°Р№РґРµРЅ С‚РѕР»СЊРєРѕ id СЌР»РµРјРµРЅС‚Р°, РЅРµ РѕР±СЂР°Р±Р°С‚С‹РІР°СЋ
    //if (Object.keys(p).length == 2 && 'tbl' in p && 'id' in p)return 0; //  РЅРµ РѕР±СЂР°Р±Р°С‚С‹РІР°СЋ
    if(!('api'in p))p.api=(typeof api == "string" ? api : '/api.php' );
    return p;
}

function LoadInput(t,v){
    t.onclick=null;
    var id=0, tbl='';
    var n=t;
    var b=getText(t);
    do{
        console.log(n);
        if(n.getAttribute('data-tbl'))tbl=n.getAttribute('data-tbl');
        if(n.nodeName=='TR'&&t.getAttribute('id')){id=n.id.slice(1);break}
        if(n.getAttribute('data-id')){id=n.getAttribute('data-id');break}
        if(n.getAttribute('data-val'))b=n.getAttribute('data-val');
    }while((n=n.parentNode) && (n.tagName!='BODY'));
    if(!id){alert('РћС€РёР±РєР° РѕРїСЂРµРґРµР»РµРЅРёСЏ id !');return false;}
    b=b.replace(/^[\s\,\.]*/, "").replace(/[\s\,\.]*$/, "");
    ajaxLoad(t,api+'?loadinput='+v+'&val='+encodeURIComponent(b)+'&id='+id+(tbl?'&tbl='+tbl:''));
}

/**
 * onChange='SendInput(this)'
 * @param t
 * @returns {boolean}
 * @constructor
 */
function SendInput(t){
    if(t.type=="number") t.setCustomValidity((/^[0-9]*$/.test(t.value)?'':t.ValidationMessage));
    if(!t.checkValidity()){
        addClass(t,'invalid');
        removeClass(t,'valid');
        setTimeout(function(){removeClass(t,'invalid');},3000);
        return false;
    }
    var str;
    var url=buildUrl(t); if(!url){console.error('SendInput: РЅРµС‚ url РІ', t);return false;}
    if(t.tagName=='SELECT') str=encodeURIComponent(t.name)+'='+encodeURIComponent(t.options[t.selectedIndex].value);
    else if((t.tagName=='INPUT')&& ((t.type=='radio')|| (t.type=='checkbox'))){str=encodeURIComponent(t.name)+'='+(t.checked?encodeURIComponent(t.value):0);}
    else str=encodeURIComponent(t.name)+'='+encodeURIComponent(t.value);
    //console.log(api,id,tbl,str, api+'?ajax='+id+(tbl?'&tbl='+tbl:''));
    ajaxLoad(t,url,'', str);
    return false;
}

function Ok(t){
    if(!t)console.warn('Ok: t РЅРµ РѕРїСЂРµРґРµР»РµРЅ!');
    //console.log('Ok',t, t.previousSibling);
    if(t.type=='checkbox' && t.parentNode && t.parentNode.nodeName=='LABEL')t=t.parentNode;
    if(t.nodeName=='SPAN'){
        addClass(t,'hide');
        while((t=t.previousSibling) && t.nodeName!='INPUT') {/*console.log('Ok:t=',t);*/}
        if(!t)return;
    }
    //console.log('Ok:valid',t);
    addClass(t,'valid');
    removeClass(t,'invalid');
    setTimeout(function(){removeClass(t,'valid');},3000);
}

// >>>> РїСЂРѕСЃРјРѕС‚СЂ РєР°СЂС‚РёРЅРєРё РІ РјРѕРґР°Р»СЊРЅРѕРј РѕРєРЅРµ >>>
function fb_error(t){
    t.alt="РќРµС‚ РёР·РѕР±СЂР°Р¶РµРЅРёСЏ";
    t.style.visibility="visible";
    var e=t.parentNode;
    e.style.height='200px';
}

/**
 * @param t IMG
 */
function fb_resize(t){
    if(!t.width&&!t.height){window.setTimeout(function() { fb_resize(t); }, 100 );return;}
    var w=t.width; var h=t.height;
    if(t.naturalHeight && t.naturalWidth){w=t.naturalWidth;h=t.naturalHeight;}
    var addW=22; // padding 10+10 border 1+1
    var addH=22;
    var e=t.parentNode; // РІРЅРµС€РЅРёР№ РєРѕРЅС‚РµР№РЅРµСЂ
    //console.log('fb_resize',e,t);
    /*e.appendChild(document.createTextNode(' ('+w+'x'+h+')') ); // РґРѕР±Р°РІР»СЏСЋ СЂР°Р·РјРµСЂ РєР°СЂС‚РёРЅРєРё СЃРЅРёР·Сѓ. Р»РѕРјР°РµС‚СЃСЏ Р»РёСЃС‚Р°РЅРёРµ
     // РїРѕР»СѓС‡Р°СЋ СЂР°Р·РјРµСЂ РґРѕРїРѕР»РЅРёС‚РµР»СЊРЅРѕР№ РёРЅС„РѕСЂРјР°С†РёРё РІ РѕРєРЅРµ
     t.style.display='none'; // СЃРєСЂС‹РІР°СЋ СЃР°РјСѓ РєР°СЂС‚РёРЅРєСѓ
     var c=window.getComputedStyle(e, null);
     var addH=parseInt(c.height);
     t.style.display='block';*/
    var W=wW()-addW; var H=wH()-addH;
    if(w<W&&h<H){}
    else if(w<h){w=Math.ceil(w*H/h);h=H;}
    else {h=Math.ceil(h*W/w);w=W;}
    if(w>W){h=Math.ceil(h*W/w);w=W;}
    if(h>H){w=Math.ceil(w*H/h);h=H;}
    t.setAttribute("width", w);
    e.style.width=(w+addW)+'px';
    t.style.width=w+'px';
    t.setAttribute("height", h);
    e.style.height=(h+addH)+'px';
    t.style.height=h+'px';
    t.style.visibility="visible";
    getElementsByClass('dragbar',fb_modal,'DIV')[0].style.width=(parseInt(w)-45)+'px';
//console.log(e,"H=",H,", W=",W,", h=",h,", w=",w);
    h=Math.ceil((H-h)/2)+'px';
    w=Math.ceil((W-w)/2)+'px';
    //console.log("top=",h,", left=",w);
    e.style.top=h;
    e.style.left=w;
    e.style.margin=0;
    e.style.overflowY='hidden';
}

var multi_image_win=0;
function openwind(o){
    var a;
    if(o.nodeName=='IMG'){a=o.alt; fil=o.getAttribute('data-src');}
    else if(o.nodeName=='A'){a=o.title;fil=o.href;}
    else {fil=o;log("fil.nodeName=",fil.nodeName);}
    if(multi_image_win){
        multi_image_win=o;
        a="<img onclick='NextImg(event)' src='"+fil+"' onload='fb_resize(this)' onerror='fb_error(this)' style='visibility:hidden' alt='"+a+"'><i onclick='NextImg(event)'></i><i onclick='NextImg(event)'></i>";
        o=fb_win(a);
        o=o.getElementsByTagName('IMG')[0];
        addEvent(o, 'touchstart', function(e) {
            e=e||window.event;
            var o=getEventTarget(e,'IMG');
            o.startPoint=e.changedTouches[0];
        });
        addEvent(o, 'touchend', NextImg);
        addEvent(o, 'selectstart', function() {return cancelBubble(e); });
        window.setTimeout(function() { var t=fb_modal.getElementsByTagName('IMG')[0]; if(!t.width&&!t.height)fb_error(t); }, 1000 );
        NextImg(fil,!0);
    }else{
        a="<img onclick='fb_close()' src='"+fil+"' onload='fb_resize(this)' onerror='fb_error(this)' style='visibility:hidden' alt='"+a+"'/>";
        fb_win(a);
    }
    return false;
}

function NextImg(fil,prev){
    console.log('NextImg1 ',fil, prev, multi_image_win);
    var back=0,e;
    if(fil.type=='click'){
        e=fil||window.event;
        back=(e.clientX<(wW()/2)); // РѕРїСЂРµРґРµР»СЏСЋ РєСѓРґР° РЅР°Р¶Р°Р»Рё РЅР°Р·Р°Рґ РёР»Рё РІРїРµСЂРµРґ
        fil=getEventTarget(fil);
        while(fil.tagName=='I')fil=fil.previousElementSibling;
    }else if(fil.type=='touchend'){
        e=fil||window.event;
        var o=getEventTarget(e,'IMG'); if(!o) return;
        var finalPoint=e.changedTouches[0];
        var xAbs = Math.abs(o.startPoint.pageX - finalPoint.pageX);
        var yAbs = Math.abs(o.startPoint.pageY - finalPoint.pageY);
        if ((xAbs > 20 || yAbs > 20) && (xAbs > yAbs)) {
            if (finalPoint.pageX < o.startPoint.pageX){ /*РЎР’РђР™Рџ Р’Р›Р•Р’Рћ*/
            }else{/*РЎР’РђР™Рџ Р’РџР РђР’Рћ*/         back=1;   }
        }else return ;
        fil=o;
    }else if(typeof fil.type !='undefined')alert(fil.type);
    var s=(fil.src?fil.src:fil);
    var els=(multi_image_win?multi_image_win.parentNode:document).getElementsByTagName("IMG");
    var elsLen=els.length;
    var old='';
    console.log('NextImg2: fil=',fil, ', els=',els);
    var f=0;
    var s0=ShortUrl(s);
    for (var i=0; i < elsLen*2; i++) {
        e=els[(i%elsLen)];
        var src=e.getAttribute('data-src'); if(!src)continue;
        //var a=e.parentNode;
        console.log('s=',s, ', e.src=',e.src, ', src=', src);
        if(f==0 && (s== e.src || s0== src)){
            if(back){
                if(!old)continue;
                //fil.style.visibility="hidden";
                fil.setAttribute("width", 'auto');
                fil.setAttribute("height", 'auto');
                fil.alt=old.alt;
                fil.src=old.getAttribute('data-src');
                //fb_resize(fil);
                //fb_ResizeDocument(fil);
                return !1;
            }
            f=1;
        }else if(f==1){
            if(prev){ // РїСЂРµРґР·Р°РіСЂСѓР·РєР°
                //console.log("РїСЂРµРґР·Р°РіСЂСѓР·РєР°",a.href);
                //if(a.href)e=new Image();e.src=a.href;
            }else{
                //fb_close();openwind(a);
                //if(a.nodeName=='A'){
                    //fil.style.visibility="hidden";
                console.log('NextImg load src=:',src);
                    fil.setAttribute("width", 'auto');
                    fil.setAttribute("height", 'auto');
                    fil.alt=e.alt;
                    fil.src=src;
                    //fb_resize(fil);
                //fb_ResizeDocument(fil);
                    //console.log(fil);
                //}else{
                    //s=a;
                //}
                //NextImg(fil,!0);
            }
            return !1;
        }
        old=e;
    }
    if(!prev)fb_close();
    return !1;
}
// <<<< РїСЂРѕСЃРјРѕС‚СЂ РєР°СЂС‚РёРЅРєРё РІ РјРѕРґР°Р»СЊРЅРѕРј РѕРєРЅРµ <<<<

/**
 * РґРѕР±Р°РІР»СЏРµС‚ РІ Р°РґСЂРµСЃРЅСѓСЋ СЃС‚СЂРѕРєСѓ Р·РЅР°С‡РµРЅРёРµ РёР· id="mail"
 * @param t
 * @returns {boolean}
 */
function addMail(t){
    var m=getObj("mail");
    if(m){
        m=m.value;
        if(IsMail(m)){ t.href=t.href+"&mail="+encodeURIComponent(m);} else {alert("РќРµРІРµСЂРЅС‹Р№ email-Р°РґСЂРµСЃ!"); return false;}
    }
    return true;
}

function addCommentCallback(num, last_comment, date, sign){
    try {
        if(num && last_comment && date && sign){
            var data=new FormData();
            data.append('num', num);
            data.append('last_comment', last_comment);
            data.append('date', date);
            data.append('sign', sign);
            data.append('ref', document.location.referrer);
            var xhr=new XMLHttpRequest();
            xhr.open('POST', '/load/jscomment.php', false);
            xhr.send(data);
            return true;
        }
        log(num, last_comment, date);
    } catch (e) {
        log(e);
    }
    return true;
}

function addSoc(a) {
    var h=encodeURIComponent(window.location.href+window.location.hash);
    var t=encodeURIComponent(document.title);
    if(a==1)h='vkontakte.ru/share.php?url='+h+'&title='+t;
    else if(a==2)h='odnoklassniki.ru/dk?st.cmd=addShare&st.s=1000&st._surl='+h+'&tkn=3009';
    else if(a==3)h='www.livejournal.com/update.bml?mode=full&subject='+t+'&event='+h;
    else if(a==4)h='twitter.com/timeline/home?status='+t+'%20'+h;
    else if(a==5)h='www.facebook.com/share.php?u='+h;
    /*else if(a==6)h='wow.ya.ru/posts_share_link.xml?url='+h+'&title='+t;
    else if(a==7)h='connect.mail.ru/share?url='+h+'&title='+t+'&description=&imageurl=';
    else if(a==8)h='moikrug.ru/share?ie=utf-8&url='+h+'&title='+t+'&description=';*/
    else return true;
    window.open('http://'+h,'Soc','screenX=100,screenY=100,height=500,width=500,location=no,toolbar=no,directories=no,menubar=no,status=no');
    return false;
}


function Adb1Banner() {
    console.log('AdbBanner');
    fb_win("<img src='/pic/adbock.jpg' style='float:left;margin-right:20px;'><h2>Р’ РІР°С€РµРј Р±СЂР°СѓР·РµСЂРµ СѓСЃС‚Р°РЅРѕРІР»РµРЅРѕ РґРѕРїРѕР»РЅРµРЅРёРµ <b>Adblock</b>, РєРѕС‚РѕСЂРѕРµ С‡Р°СЃС‚РёС‡РЅРѕ Р±Р»РѕРєРёСЂСѓРµС‚ С„СѓРЅРєС†РёРѕРЅР°Р» СЃР°Р№С‚Р°." +
        "<br>РќРµРѕР±С…РѕРґРёРјРѕ РѕС‚РєР»СЋС‡РёС‚СЊ РµРіРѕ РЅР° РЅР°С€РµРј СЃР°Р№С‚Рµ." +
        "<br>Р”Р»СЏ СЌС‚РѕРіРѕ РЅР°Р¶РјРёС‚Рµ РЅР° РєСЂР°СЃРЅС‹Р№ Р·РЅР°С‡РѕРє ABP Рё РІС‹Р±РµСЂРёС‚Рµ '<b>РћС‚РєР»СЋС‡РёС‚СЊ РЅР° " + document.location.hostname + "</b>'</h2>"+
        "<br>РџРѕСЃР»Рµ СЌС‚РѕРіРѕ РѕР±РЅРѕРІРёС‚Рµ СЃС‚СЂР°РЅРёС†Сѓ СЃ РїРѕРјРѕС‰СЊСЋ F5");
}

onDomReady(function(){oef();Banner_Fix("rekl");ToTop();/*setTimeout(AdbDetector(),3000);*/});
var adsOk=window.adsOk || 0; // 1-СЂР°Р±РѕС‚Р°РµС‚, -1-Р±Р»РѕРєРёСЂРѕРІР°РЅРЅР°, 0-РЅРµРѕРїСЂРµРґРµР»РµРЅРѕ

function log(e){if(typeof console!="undefined"&& typeof console.log === "function") console.log(e);}

function CalendarLoad(e){
    if (typeof _Calendar == "object") {
        _Calendar.lcs(e);
    }else LoadScript('/calendar_kdg.min.js', function () {
        _Calendar.lcs(e)
    });
}
function oef_d(e){
    e=e||window.event; /*if(typeof window.event == 'undefined')*/window.event=e;
    var o = getEventTarget(e);
    var b=(e.which?(e.which < 2):(e.button < 2));
    var c=(e.ctrlKey||e.shiftKey);// РµСЃР»Рё РЅР°Р¶Р°С‚Р° Ctrl РёР»Рё Shift
    if(o.parentNode&&o.parentNode.nodeName=='A')o=o.parentNode; // SPAN РІРЅСѓС‚СЂРё A
    var cl=o.classList;

    var u;
    //console.log(b,o,o.classList);
    //alert('stop '+ o.nodeName);
    if(o.nodeName=='BODY'||o.nodeName=='HTML') {

    /*}else if(o.classList.contains('adb') && adsOk<1 && typeof adsbygoogle === 'undefined' ){
        o=$('.adsbygoogle')[0];
        if(o && !isVisible(o))adsOk=-5;
        else if (o && o.firstElementChild&&o.firstElementChild.firstElementChild&&o.firstElementChild.firstElementChild.childElementCount===0) adsOk = -4;
        else if(adsOk==0){
            u=document.querySelectorAll( 'ins.adsbygoogle iframe' );
            if(u.length>0)adsOk=1;
            else if(document.querySelector( 'ins.adsbygoogle' ))adsOk=-2;
        }
        if(adsOk<0) {
            console.error('Adblock detected!', adsOk);
            AdbBanner();
        }*/
    }else if(b&&cl.contains('confirm')){
        isConfirm(e, o);
    }else if(b&&cl.contains('modal') ){
	if(c)return;
	LoadMain(e);
    }else if(b&&cl.contains('h-block') ){
        if((u=o.getAttribute('data-target'))) {
            u=getObj(u);
        }else{
            u = o.nextElementSibling;
        }
        u.classList.toggle("hide");
        cl.toggle("close");

    }else if(b&&o.nodeName=='INPUT'&&cl.contains('calendar') ){
        console.log('!5');
        CalendarLoad(e);

    }else if(b&&o.nodeName=='A'&&cl.contains('ajax') ){
        e.stopPropagation ? e.stopPropagation() : (event.cancelBubble=true);
        if(e.preventDefault)e.preventDefault();
        if(!c)ajaxLoad(o, o.href);

        //ajaxLoad((o.getAttribute('target')?o.getAttribute('target'):''),o.href);

    }else if(b && (u=o.getAttribute('data-src')) ){
        if(o.nodeName=='A'){
            o.href=u;
            o.removeAttribute('data-src');
            return; // РїРµСЂРµР№С‚Рё РїРѕ СЃСЃС‹Р»РєРµ
        }else if(o.nodeName=='IMG'){
            openwind(o);
        }else{
            return;
        }

    }else if(b && (u=buildParam(o)) ){
        var url=u['api'];
        for(var k in u)if(k!='api')url=url+(url.indexOf('?')>=0?'&':'?')+k+'='+encodeURIComponent(u[k]);
        console.log(url);
        ajaxLoad('', url );

    }else if(o.nodeName.substring(0,1)==='H'&&(u=o.getAttribute('id'))){
        document.location.hash=u;
        o.insertAdjacentHTML('beforeend', ' <span id="TmpUrl">'+ (u=document.location)+'</span>');
        if(copyToClipboard(getObj('TmpUrl'))) {
            removeID('TmpUrl');
            fb_win('<br>РЎСЃС‹Р»РєР° СЃРєРѕРїРёСЂРѕРІР°РЅР° РІ Р±СѓС„РµСЂ:<br>'+u, 2);
        }

    }else if(!document.getElementById('main')|| o.nodeName!='A'){
        return;
        // РґР°Р»РµРµ РѕР±СЂР°Р±Р°С‚С‹РІР°СЋ С‚РѕР»СЊРєРѕ <a ... РїСЂРё РЅР°Р»РёС‡РёРё Р±Р»РѕРєР° id='main'
    }else if(o.pathname.indexOf('function')>=0 && o.onclick==null  && !LoadMain(e) ){

    //}else if(o.pathname.indexOf('/example/')>=0 && o.pathname.indexOf('/index.')<0 && o.pathname.substring(lp.length-1)!='/' && o.onclick==null && !InWin(e)){

    }else{
        return;
    }
    e.preventDefault ? e.preventDefault() : (e.returnValue=false);
    e.stopPropagation ? e.stopPropagation() : (event.cancelBubble=true);
}

function isConfirm(e,o){
    e=e||window.event;
    if(!o)o = getEventTarget(e,'A'); // Рј.Р±.SPAN РІРЅСѓС‚СЂРё A
    //e.stopPropagation ? e.stopPropagation() : (event.cancelBubble=true);
    //if(e.preventDefault)e.preventDefault();
    console.log('isConfirm',o);
    cancelBubble(e);
    if(e && e.shiftKey || confirm((o.title?o.title:'РЈРґР°Р»РёС‚СЊ')+'?'))ajaxLoad(o /*target*/,o.href);
    return false;
}

function setCursorPosition(pos, e) {
    e.focus();
    if (e.setSelectionRange) e.setSelectionRange(pos, pos);
    else if (e.createTextRange) {
        var range = e.createTextRange();
        range.collapse(true);
        range.moveEnd("character", pos);
        range.moveStart("character", pos);
        range.select()
    }
}

/** РЅР° РІСЃРµ <input class="mask">
 * @param e
 */
function mask(e) {
    if(this.placeholder.length==0)return;
    var matrix = this.placeholder,// .defaultValue
        i = 0,
        def = matrix.replace(/\D/g, ""),
        val = this.value.replace(/\D/g, "");
    if(def.length >= val.length) val = def;
    matrix = matrix.replace(/[_\d]/g, function(a) {
        return val.charAt(i++) || "_"
    });
    this.value = matrix;
    i = matrix.lastIndexOf(val.substr(-1));
    i < matrix.length && matrix != this.placeholder ? i++ : i = matrix.indexOf("_");
    setCursorPosition(i, this)
}

function cancelBubble(e){
    if (window.event) {
        e.cancelBubble = true;
        e.returnValue = false;
        e.cancel = true;
    }
    if (e.stopPropagation && e.preventDefault) {
        e.stopPropagation();
        e.preventDefault();
    }
    return false;

}

function checkAll(t) {
    var u = t.parentNode.querySelectorAll('input[type=checkbox]:not([data-all="0"])');
    u.forEach(function(e){
        console.log(e);
        e.checked=!e.checked;
    });
}
function NumChars(data,o) {
    var t=70;
    if(data){
        data=getValue(data);
        data = s = data.length;
        if (data > t)t = (t > 70 ? 153 : 67);
        c = Math.ceil(data / t);
        data = data + ' (' + c + ')';
        if (c > 1) {
            s = Math.ceil(c * t) - s;
            if (s != 0) {
                if ((s / t) > 0.5)data = data + ' ' + (s - t);
                else data = data + '+' + (s);
            }
        }
        if(typeof(o)!="object")o=getObj(o);
        o.innerHTML = data;
    }
}

function getSelText(){
    var txt = '';
    if (window.getSelection){
        txt = window.getSelection();
    }else if (document.getSelection){
        txt = document.getSelection();
    }else if (document.selection){
        txt = document.selection.createRange().text;
    }
    return txt;
}

function selectText(target) {
    var rng, sel;
    if (document.createRange) {
        rng = document.createRange();
        rng.selectNode(target)
        sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(rng);
    } else {
        sel = document.body.createTextRange();
        sel.moveToElementText(target);
        sel.select();
    }
    return sel;
}
// https://habr.com/ru/post/256027/
function copyToClipboard(copyText)
{
    var s=selectText(copyText);
    if(s) {
        try {
            document.execCommand("copy");
            console.log('РЎРєРѕРїРёСЂРѕРІР°Р»: ', s);
        } catch (err) {
            console.error('РќРµ СЃРјРѕРі СЃРєРѕРїРёСЂРѕРІР°С‚СЊ', s, err);
            return false;
        }
        return s;
    }else return false;
}

// РІС‹РІРѕРґРёС‚ РєРѕР»РёС‡РµСЃС‚РІРѕ РѕСЃС‚Р°РІС€РёС…СЃСЏ СЃРёРјРІРѕР»РѕРІ РІ INPUT Рё TEXTAREA Рё РјРµРЅСЏРµС‚ СЂР°Р·РјРµСЂ РѕР±Р»Р°СЃС‚Рё
// РµСЃР»Рё maxlength РЅРµ Р·Р°РґР°РЅРѕ, С‚Рѕ РєРѕР»-РІРѕ РЅР°Р±СЂР°РЅРЅС‹С…
//  oninput="countNumChars(this,'СЃ_СЃСЃСЃ')"
function countNumChars(t,o) {
    var data = getValue(t);
    if (data) {
        var max;
        if (o) {
            var s = data.length;
            max = t.getAttribute('maxlength');
            if (max > 0) s = max - s;
            ((typeof(o)!="object")?document.getElementById(o):o).innerHTML=s;
        }
        //this.NumCharsTimeout = setTimeout("_SMS.NumChars();", 700);
        if(t.tagName=='TEXTAREA') {
            max=t.getAttribute('startHeight');
            if(!max)t.setAttribute('startHeight', max=parseInt(t.scrollHeight));
            t.style.height = 'auto'
            t.style.height = Math.max(max,t.scrollHeight) + 2 + "px";
        }
    }
    return false;
}

function editon(t,id){
    try {
        t.nextElementSibling.onclick = function () {
            CKEDITOR.instances[id].execCommand('maximize');
        };
    }catch (e){console.error(e);}
    t.style.display='none';
    var o=document.createElement('img');
    o.setAttribute('src','/pic/loading.gif');
    t.parentNode.insertBefore(o,t);
    LoadScript("/ckeditor/ckeditor.js",function(){ removeID(o); CKEDITOR.replace( id ); });
    return false;
}
function editSave(t){
    if(typeof CKEDITOR == 'object'){
        var instance;
        for ( instance in CKEDITOR.instances )
            CKEDITOR.instances[instance].updateElement();
        /*var editor = CKEDITOR.instances.description;
         getObj('description').value=editor.getData();*/
    }
}
function fb_full(id){
    var o1=getElementsByClass('fb-win1',fb_modal,'DIV'); o1=o1[0]; if(!o1)return;
    DD.DDobj=o1;
    DD.full();
    var o=getObj(id);
    var s=o.style;
    var c=window.getComputedStyle(o, null);
    if(o.getAttribute('data-left')){
        s.left = o.getAttribute('data-left');
        s.top = o.getAttribute('data-top');
        s.width=o.getAttribute('data-width');
        s.height=o.getAttribute('data-height');
        s.marginLeft=o.getAttribute('data-marginLeft');
        s.position=o.getAttribute('data-position');
        o.removeAttribute('data-left');
        o.removeAttribute('data-top');
        o.removeAttribute('data-width');
        o.removeAttribute('data-height');
        o.removeAttribute('data-marginLeft');
        o.removeAttribute('data-position');
        removeID('NormalBlock');
    }else{
        o.setAttribute('data-left',c.left);
        o.setAttribute('data-top',c.top);
        o.setAttribute('data-width',c.width);
        o.setAttribute('data-height',c.height);
        o.setAttribute('data-marginLeft',c.marginLeft);
        o.setAttribute('data-position',c.position);
        s.position='absolute';
        s.left = "0px";
        s.top = "0px";
        s.width=(wW()-10)+'px';
        s.height=(wH()-10)+'px';
        s.marginLeft=0;
        var d=document.createElement('div');
        d.setAttribute('id','NormalBlock');
        addClass(d,'button');
        addEvent(d, 'click', function(){fb_full(id)});
        s=d.style;
        s.position='fixed';
        s.right = "0";
        s.top = "0";
        s.zIndex=999999;
        document.body.appendChild(d);
        d.innerHTML='РЎРїР°С…РЅСѓС‚СЊ';
    }
    return false;
}