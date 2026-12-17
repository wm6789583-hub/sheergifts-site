/* שיר מתנות · עיצוב גרסה 8 על קונימבו (נטען רק בקובץ ההיברידי שמוגדר לו) */
(function(){
if(window.__sg8)return;window.__sg8=1;
var me=document.currentScript&&document.currentScript.src||'';
var BASE=window.SG8_BASE||me.replace(/[^\/]*$/,'');
var IMG=BASE+'img/';
var H=document.documentElement;H.classList.add('sg8-on','sg8-wait');
setTimeout(function(){H.classList.remove('sg8-wait')},2500);
var l=document.createElement('link');l.rel='stylesheet';l.href=BASE+'sg8.css';document.head.appendChild(l);
var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800;900&display=swap';document.head.appendChild(f);

var DEPTS=[{"k": "catering", "id": 403465, "t": "קייטרינג בוטיק", "line": "עיצובי כיבוד, עוגות, פרלינים ויין, מוכנים להגשה", "subs": [["מארזי כיבוד בוטיק", 422534], ["מגשי עוגות", 422533], ["עוגות מעוצבות", 422532], ["מגשי פירות", 422550], ["המלוחים שלנו", 422531], ["פרלינים", 422530], ["יין ואלכוהול", 423385]]}, {"k": "designed", "id": 422536, "t": "מתנות מעוצבות", "line": "מתנות שעיצבנו לכל שמחה, מאירוסין ועד חלאקה", "subs": [["אירוסין", 422541], ["חתונה", 422540], ["בר מצווה", 422539], ["בת מצווה", 437018], ["הולדת בן/בת", 422538], ["שבת חתן", 422537], ["חלאקה", 422535]]}, {"k": "his_her", "id": 422488, "t": "לגבר ולאישה", "line": "קופסאות תכשיטים, תיקים, אקססוריז וקרן קופל", "subs": [["מתנות לגבר", 422552], ["מתנות לנשים ונערות", 422490], ["חורף", 422551], ["קופסאות תכשיטים", 422489], ["תיקי איפור", 422544], ["תיקים", 422543], ["קרן קופל", 422487]]}, {"k": "judaica", "id": 422573, "t": "יודאיקה", "line": "לשולחן השבת ולבית היהודי", "subs": [["מגשי חלות", 422523], ["מפיות לחלות", 422522], ["נטלות", 422518], ["מים אחרונים", 422519], ["שבת", 422521], ["סטנדרים", 422520], ["כיסוי לפלטה", 422524]]}, {"k": "kitchen", "id": 422574, "t": "כלי בית", "line": "מערכות אוכל, קריסטל, כלי הגשה ואירוח", "subs": [["מערכות אוכל", 422517], ["Villeroy & Boch", 580342], ["סכו\"ם וכפות הגשה", 422516], ["כוסות קריסטל", 422546], ["בקבוקי קריסטל", 422545], ["כלי הגשה קריסטל", 422515], ["כלי הגשה ואירוח", 422514], ["פלייסמנטים", 422511], ["חבקים", 422509], ["לוסייט", 422508], ["פיפ סטודיו", 422506], ["PAMPA BAY", 804134], ["סירים ומחבתות", 422493], ["מוצרי אפיה", 422492], ["גאדגטים למטבח", 422491]]}, {"k": "decor", "id": 422499, "t": "אקססוריז לבית", "line": "נוי, ריח, פרחים, תאורה ופריטי ריהוט", "subs": [["מוצרי נוי", 422502], ["מפיצי ריח", 422500], ["פרחים", 430404], ["אגרטלים", 579650], ["מנורות ואהילים", 422549], ["שעוני קיר", 422503], ["עגלות תה", 422504], ["פריטי ריהוט", 422505], ["סטים לאמבטיה", 422498]]}, {"k": "textile", "id": 422581, "t": "טקסטיל לבית", "line": "מפות ומפיות, מצעים ומגבות", "subs": [["מפות ומפיות", 422496], ["מצעים", 422495], ["מגבות", 422494]]}, {"k": "baby", "id": 423383, "t": "תינוקות", "line": "לתינוק החדש, ולמי שמחכה לו", "subs": [["בגדי תינוקות", 422485], ["שמיכות ומצעי תינוקות", 422486], ["אביזרים וציוד לתינוק", 422484], ["משחקי תינוקות", 422477], ["דובונים", 422480], ["אוניברסיטה וטרמפולינות", 422483]]}, {"k": "games", "id": 422285, "t": "משחקים", "line": "משחקי עץ, חברה, יצירה ומשחקים יהודיים", "subs": [["משחקי עץ", 422479], ["משחקי חברה", 422476], ["משחקי יצירה", 422475], ["משחקי הרכבה", 422478], ["משחקים יהודיים", 422284], ["בובות ועגלות בובה", 422548], ["מכוניות ואופניים", 422542]]}, {"k": "holidays", "id": 422572, "t": "חגים", "line": "מתנות וכלים לכל חגי השנה", "subs": [["חנוכה", 422528], ["ט\"ו בשבט", 422527], ["פורים", 423376], ["פסח", 422526], ["שבועות", 422525], ["ראש השנה", 422529], ["סוכות", 422547]]}];
var SPRITE="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n <symbol id=\"ar\" viewBox=\"0 0 26 14\"><path d=\"M25 7H2m6-6L2 7l6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></symbol>\n <symbol id=\"i-designed\" viewBox=\"0 0 24 24\"><path d=\"M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0\"/></symbol>\n <symbol id=\"i-catering\" viewBox=\"0 0 24 24\"><path d=\"M4 20h16M5 20v-6h14v6M7 14V11h10v3M12 11V8M12 5.5v.5\"/></symbol>\n <symbol id=\"i-his_her\" viewBox=\"0 0 24 24\"><path d=\"M6 4h12l3 5-9 11L3 9zM3 9h18M9 4l3 5 3-5M12 9v11\"/></symbol>\n <symbol id=\"i-judaica\" viewBox=\"0 0 24 24\"><path d=\"M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v5M8 21h8\"/></symbol>\n <symbol id=\"i-kitchen\" viewBox=\"0 0 24 24\"><path d=\"M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6M17 21V3c-2 1-3 4-3 8h3\"/></symbol>\n <symbol id=\"i-decor\" viewBox=\"0 0 24 24\"><path d=\"M9 3h6M10 3c0 3-4 5-4 10a6 6 0 0 0 12 0c0-5-4-7-4-10M7 13h10\"/></symbol>\n <symbol id=\"i-textile\" viewBox=\"0 0 24 24\"><path d=\"M4 5h16v4H4zM6 9v10h12V9M9 13h6\"/></symbol>\n <symbol id=\"i-baby\" viewBox=\"0 0 24 24\"><path d=\"M3 11h12a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM15 11V5a4 4 0 0 1 4-1M7 19.5a1.5 1.5 0 1 0 0 .1M14 19.5a1.5 1.5 0 1 0 0 .1\"/></symbol>\n <symbol id=\"i-games\" viewBox=\"0 0 24 24\"><path d=\"M4 4h16v16H4z\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1\"/><circle cx=\"15.5\" cy=\"15.5\" r=\"1\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1\"/><circle cx=\"8.5\" cy=\"15.5\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/></symbol>\n <symbol id=\"i-holidays\" viewBox=\"0 0 24 24\"><path d=\"M12 3v3M4 8v4a8 8 0 0 0 16 0V8M8 8v3a4 4 0 0 0 8 0V8M12 8v12M8 21h8\"/></symbol>\n <symbol id=\"i-biz\" viewBox=\"0 0 24 24\"><path d=\"M3 8h18v12H3zM8 8V5h8v3M3 13h18\"/></symbol>\n <symbol id=\"i-pin\" viewBox=\"0 0 24 24\"><path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/></symbol>\n <symbol id=\"i-phone\" viewBox=\"0 0 24 24\"><path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"/></symbol>\n <symbol id=\"i-cart\" viewBox=\"0 0 24 24\"><path d=\"M3 4h2l2.4 11h11L21 7H6.2\"/><circle cx=\"9\" cy=\"19.5\" r=\"1.4\"/><circle cx=\"17\" cy=\"19.5\" r=\"1.4\"/></symbol>\n <symbol id=\"i-search\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m16 16 4.5 4.5\"/></symbol>\n <symbol id=\"i-card\" viewBox=\"0 0 24 24\"><path d=\"M4 6h16v12H4z\"/><path d=\"m4 7 8 6 8-6\"/></symbol>\n <symbol id=\"i-truck\" viewBox=\"0 0 24 24\"><path d=\"M3 7h11v9H3zM14 10h4l3 3v3h-7\"/><circle cx=\"7\" cy=\"17.5\" r=\"1.6\"/><circle cx=\"17\" cy=\"17.5\" r=\"1.6\"/></symbol>\n <symbol id=\"i-store\" viewBox=\"0 0 24 24\"><path d=\"M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5\"/></symbol>\n <symbol id=\"i-chat\" viewBox=\"0 0 24 24\"><path d=\"M4 5h16v11H9l-5 4z\"/></symbol>\n <symbol id=\"i-filter\" viewBox=\"0 0 24 24\"><path d=\"M4 6h16M7 12h10M10 18h4\"/></symbol>\n <symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6 6 18\"/></symbol>\n <symbol id=\"i-plus\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></symbol>\n <symbol id=\"i-minus\" viewBox=\"0 0 24 24\"><path d=\"M5 12h14\"/></symbol>\n <symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path d=\"m5 12 4.5 4.5L19 7\"/></symbol>\n <symbol id=\"i-chev\" viewBox=\"0 0 24 24\"><path d=\"m9 6 6 6-6 6\"/></symbol>\n<symbol id=\"i-all\" viewBox=\"0 0 24 24\"><circle cx=\"6\" cy=\"12\" r=\"1.3\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\"/><circle cx=\"18\" cy=\"12\" r=\"1.3\"/></symbol><symbol id=\"i-fire\" viewBox=\"0 0 24 24\"><path d=\"M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3 1-1-2-1-4 0-6z\"/></symbol></svg>";
var HOME="<main class=\"w\"><!-- HERO -->\n<section class=\"hero\">\n<a class=\"camp\" href=\"/422528\">\n<div class=\"a\">\n<small>קולקציית חנוכה תשפ\"ז</small>\n<h1>חנוכה.<em>באור מלא.</em></h1>\n<p>מגשים לחנוכייה, סביבונים מכסף, סדרי הדלקה ומתנות קטנות לכל ערב.</p>\n<span class=\"wbtn\">לכל מתנות חנוכה <svg><use href=\"#ar\"/></svg></span>\n</div>\n<div class=\"b\">\n<div class=\"lbl\"><svg viewBox=\"0 0 34 18\" width=\"40\" height=\"21\" aria-hidden=\"true\"><path d=\"M17 16C13 6 4 1 2 4s6 9 15 12zm0 0c3-9 9-14 12-12s-3 9-12 12z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/></svg><span>חנוכה תשפ״ז</span></div>\n<div class=\"num\" id=\"days\">2<small>ימים לחנוכה</small></div>\n<div class=\"bar\"><b>נר ראשון · יום שישי 4.12</b><span>5787</span></div>\n</div>\n</a>\n<div class=\"side\">\n<a class=\"ban\" href=\"#baby\"><img src=\"{IMG}37.webp\" alt=\"דובונים ומובייל לתינוק\"><small>לתינוק וליולדת</small><b>מתנת לידה שנפתחת יפה</b><span class=\"pill\">לעולם התינוק</span></a>\n<a class=\"ban\" href=\"#table\"><img src=\"{IMG}06.webp\" alt=\"שולחן ערוך עם צלחות זהב\"><small>שולחן ואירוח</small><b>שולחן שאורחים זוכרים</b><span class=\"pill\">לכלי ההגשה</span></a>\n</div>\n</section>\n<!-- CATEGORIES -->\n<section class=\"sec\">\n<div class=\"sh\"><div><span class=\"k\">המחלקות שלנו</span><h2>מה תרצו למצוא היום?</h2></div></div>\n<div class=\"tiles\" id=\"tiles\"></div>\n</section>\n<!-- HANUKKAH RAIL -->\n<section class=\"sec\">\n<div class=\"sh\"><div><span class=\"k\">לפני החג</span><h2><span class=\"ic\"><svg class=\"i\"><use href=\"#i-fire\"/></svg></span>מתנות לחנוכה</h2></div><div style=\"display:flex;gap:16px;align-items:center\"><a class=\"all\" href=\"/422528\">לכל המוצרים <svg width=\"26\" height=\"14\"><use href=\"#ar\"/></svg></a><div class=\"arw\" data-for=\"rH\"><button aria-label=\"הקודם\">›</button><button aria-label=\"הבא\">‹</button></div></div></div>\n<div class=\"rail\" id=\"rH\"></div>\n</section>\n<!-- BRAND BANNERS -->\n<section class=\"sec\">\n<div class=\"sh\"><div><span class=\"k\">מותגים ועולמות</span><h2>כל מה שיפה, במקום אחד</h2></div></div>\n<div class=\"brs\">\n<a class=\"ban\" href=\"/422487\"><img src=\"{IMG}41.webp\" alt=\"פסלוני אמייל של קרן קופל\"><small>מיניאטורות ותכשיטים</small><b>קרן קופל</b><span class=\"pill\">לקולקציה</span></a>\n<a class=\"ban\" href=\"/580342\"><img src=\"{IMG}11.webp\" alt=\"קיר מערכות אוכל\"><small>מערכות אוכל</small><b>Villeroy & Boch</b><span class=\"pill\">לקולקציה</span></a>\n<a class=\"ban\" href=\"/422500\"><img src=\"{IMG}24.webp\" alt=\"נרות ומפיצי ריח בקופסאות מתנה\"><small>מוכנים לתת</small><b>נרות ומפיצי ריח</b><span class=\"pill\">לכל המפיצים</span></a>\n<a class=\"ban\" href=\"/579650\"><img src=\"{IMG}14.webp\" alt=\"אגרטלי זכוכית אדומים\"><small>נוי לבית</small><b>אגרטלים ופרחים</b><span class=\"pill\">לכל הנוי</span></a>\n</div>\n</section>\n<!-- DESIGNED GIFTS RAIL -->\n<section class=\"sec\">\n<div class=\"sh\"><div><span class=\"k\">מעוצבים ביד בחנות</span><h2><span class=\"ic\"><svg class=\"i\"><use href=\"#i-designed\"/></svg></span>מארזי מתנה מעוצבים</h2></div><div style=\"display:flex;gap:16px;align-items:center\"><a class=\"all\" href=\"/422536\">לכל המארזים <svg width=\"26\" height=\"14\"><use href=\"#ar\"/></svg></a><div class=\"arw\" data-for=\"rD\"><button aria-label=\"הקודם\">›</button><button aria-label=\"הבא\">‹</button></div></div></div>\n<div class=\"rail\" id=\"rD\"></div>\n</section>\n<!-- TABLE WORLD -->\n<section class=\"sec\" id=\"table\">\n<a class=\"world\" href=\"/422574\"><img src=\"{IMG}03.webp\" alt=\"שולחן ערוך בחנות עם צלחות זהב ואגרטל קריסטל\"><div class=\"t\"><small>השראה לכל ארוחה</small><h2>עולם השולחן של שיר</h2><p>מערכות אוכל, סכו\"ם מוזהב, כוסות קריסטל ומפות רקומות. כל השולחנות נערכו אצלנו בחנות.</p><span class=\"pill\">לכל כלי הבית</span></div></a>\n</section>\n<section class=\"sec\" style=\"margin-top:22px\">\n<div class=\"sh\"><div><h2><span class=\"ic\"><svg class=\"i\"><use href=\"#i-kitchen\"/></svg></span>לשולחן ולאירוח</h2></div><div style=\"display:flex;gap:16px;align-items:center\"><a class=\"all\" href=\"/422574\">לכל המוצרים <svg width=\"26\" height=\"14\"><use href=\"#ar\"/></svg></a><div class=\"arw\" data-for=\"rK\"><button aria-label=\"הקודם\">›</button><button aria-label=\"הבא\">‹</button></div></div></div>\n<div class=\"rail\" id=\"rK\"></div>\n</section>\n<section class=\"sec\" style=\"margin-top:22px\">\n<div class=\"tg\">\n<figure><img src=\"{IMG}26.webp\" alt=\"הורטנזיות כחולות על שולחן ערוך\" loading=\"lazy\"></figure>\n<figure><img src=\"{IMG}05.webp\" alt=\"פלייסמנטים מוזהבים\" loading=\"lazy\"></figure>\n<figure><img src=\"{IMG}21.webp\" alt=\"מפיות עם אות רקומה\" loading=\"lazy\"></figure>\n<figure><img src=\"{IMG}32.webp\" alt=\"מפה רקומה וסכו״ם זהב\" loading=\"lazy\"></figure>\n<figure><img src=\"{IMG}01.webp\" alt=\"שולחן כחול לבן\" loading=\"lazy\"></figure>\n</div>\n</section>\n<!-- BABY WORLD -->\n<section class=\"sec\" id=\"baby\">\n<a class=\"world bl\" href=\"/423383\"><img src=\"{IMG}30.webp\" alt=\"פינת התינוק בחנות: עריסה, דובונים ומשטח פעילות\"><div class=\"t\"><small>לתינוק וליולדת</small><h2>ברוכים הבאים לעולם</h2><p>סטים לתינוק בקופסאות מתנה, שמיכות, דובונים ועריסות. מתנת לידה שמגיעה מוכנה לתת.</p><span class=\"pill\">לכל עולם התינוק</span></div></a>\n</section>\n<section class=\"sec\" style=\"margin-top:22px\">\n<div class=\"sh\"><div><h2><span class=\"ic\"><svg class=\"i\"><use href=\"#i-baby\"/></svg></span>מתנות לתינוק</h2></div><div style=\"display:flex;gap:16px;align-items:center\"><a class=\"all\" href=\"/423383\">לכל המוצרים <svg width=\"26\" height=\"14\"><use href=\"#ar\"/></svg></a><div class=\"arw\" data-for=\"rB\"><button aria-label=\"הקודם\">›</button><button aria-label=\"הבא\">‹</button></div></div></div>\n<div class=\"rail\" id=\"rB\"></div>\n</section>\n<!-- JUDAICA RAIL -->\n<section class=\"sec\">\n<div class=\"sh\"><div><span class=\"k\">לשולחן השבת</span><h2><span class=\"ic\"><svg class=\"i\"><use href=\"#i-judaica\"/></svg></span>יודאיקה</h2></div><div style=\"display:flex;gap:16px;align-items:center\"><a class=\"all\" href=\"/422573\">לכל המוצרים <svg width=\"26\" height=\"14\"><use href=\"#ar\"/></svg></a><div class=\"arw\" data-for=\"rJ\"><button aria-label=\"הקודם\">›</button><button aria-label=\"הבא\">‹</button></div></div></div>\n<div class=\"rail\" id=\"rJ\"></div>\n</section>\n<!-- CORPORATE -->\n<section class=\"sec\" id=\"corp\">\n<div class=\"corp\">\n<div class=\"t\"><span class=\"pill\">מחלקת עסקים</span><h2>מתנות לעובדים <em>וללקוחות</em></h2><p style=\"color:rgb(255 255 255 / .78)\">לחג, לאירוע חברה או כדי להגיד תודה. מתאימים מארז לתקציב ולכמות.</p>\n<ul><li>מארז אחיד לכולם, או כמה רמות</li><li>כרטיס ברכה עם שם החברה</li><li>משלוח לכתובות שונות, או איסוף מרוכז</li></ul>\n<a class=\"wbtn\" href=\"https://wa.me/97235700922?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%90%D7%A0%D7%99%20%D7%9E%D7%97%D7%A4%D7%A9%20%D7%9E%D7%AA%D7%A0%D7%95%D7%AA%20%D7%9C%D7%A2%D7%95%D7%91%D7%93%D7%99%D7%9D\" target=\"_blank\" rel=\"noopener\">לקבלת הצעה בוואטסאפ <svg><use href=\"#ar\"/></svg></a></div>\n<div class=\"im\"><img src=\"{IMG}27.webp\" alt=\"קופסאות מתנה שחורות עם פרחים לבנים\" loading=\"lazy\"></div>\n</div>\n</section>\n<!-- SERVICES -->\n<section class=\"sec\" id=\"visit\">\n<div class=\"svc\">\n<div><span class=\"c\"><svg class=\"i\"><use href=\"#i-designed\"/></svg></span><p><b>אריזת מתנה</b><span>בצלופן או בקופסת יוקרה</span></p></div>\n<div><span class=\"c\"><svg class=\"i\"><use href=\"#i-card\"/></svg></span><p><b>כרטיס ברכה</b><span>עם הנוסח שלכם</span></p></div>\n<div><span class=\"c\"><svg class=\"i\"><use href=\"#i-truck\"/></svg></span><p><b>משלוחים</b><span>שליחויות, או משלוח מיוחד למארזים</span></p></div>\n<div><span class=\"c\"><svg class=\"i\"><use href=\"#i-store\"/></svg></span><p><b>החנות בבני ברק</b><span>מרדכי אנילביץ 8 · <span id=\"open\"></span></span></p></div>\n</div>\n</section></main>";
var ORDER=['designed','holidays','kitchen','judaica','baby','decor','textile','his_her','catering','games'];
var SUBT={designed:'לכל שמחה',holidays:'חנוכה ועוד',kitchen:'הגשה וקריסטל',judaica:'לשולחן השבת',baby:'לתינוק וליולדת',decor:'נוי וריח',textile:'מפות ומגבות',his_her:'תכשיטים ואקססוריז',catering:'כיבוד ופרלינים',games:'עץ, חברה ויצירה'};
var PHOTO={designed:'24',holidays:'16',kitchen:'03',judaica:'18',baby:'37',decor:'14',textile:'13',his_her:'38',games:'47'};
var CART='/orders/sheergifts/new';
var dept=function(k){for(var i=0;i<DEPTS.length;i++)if(DEPTS[i].k===k)return DEPTS[i]};
var cat=function(id){return '/'+id};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var ico=function(k){return '<svg class="i"><use href="#i-'+k+'"/></svg>'};
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var WA='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';

function cartCount(){var e=$('.cart_with_items_counter');var n=e?parseInt(e.textContent,10)||0:0;$$('[data-c]').forEach(function(x){x.hidden=!n;x.textContent=n})}

function header(active){
 var q=new URLSearchParams(location.search).get('q')||'';if(/[?&]budget=/.test(location.search))q='';
 var top=document.createElement('div');top.className='sg8 sg8-top';
 top.innerHTML='<header class="hd"><div class="w row">'
 +'<button class="burger" id="sg8Open" aria-label="תפריט"><svg class="i"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>'
 +'<a class="logo" href="/" aria-label="שיר מתנות, לדף הבית"><div class="lm"><img src="'+IMG+'logo-mark-light.svg" alt="Sheer Gifts שיר מתנות"><i class="slg">מקום אחד, אלפי פריטים</i></div><span>מקום אחד, אלפי פריטים<small>מרדכי אנילביץ 8, בני ברק</small></span></a>'
 +'<form class="srch" action="/search/" method="get" role="search"><input name="q" value="'+esc(q)+'" placeholder="מה תרצו למצוא?" aria-label="חיפוש באתר"><button aria-label="חיפוש">'+ico('search')+'</button></form>'
 +'<div class="tools"><a class="tl wide" href="/#corp">'+ico('biz')+'מתנות לעסקים</a><a class="tl" href="/#visit">'+ico('pin')+'החנות</a><a class="tl" href="/contact">'+ico('phone')+'צור קשר</a><a class="tl cart" href="'+CART+'">'+ico('cart')+'עגלה<i data-c hidden>0</i></a></div>'
 +'</div><nav class="cats" aria-label="מחלקות"><div class="w"><a href="/?packs=1" class="'+(active==='packs'?'on ':'')+'pk">מארזים מוכנים</a>'+ORDER.map(function(k){var d=dept(k);return '<a href="'+cat(d.id)+'" class="'+(k===active?'on ':'')+(k==='holidays'?'hot':'')+'">'+d.t+'</a>'}).join('')+'</div></nav></header>'
 +'<div class="drawer" id="sg8Drawer"><nav aria-label="תפריט נייד"><img src="'+IMG+'logo-mark-dark.svg" alt="שיר מתנות" style="height:64px;margin:4px auto 6px"><p class="slg" style="text-align:center;margin:0 0 12px">מקום אחד, אלפי פריטים</p><a href="/?packs=1">'+ico('designed')+'מארזים מוכנים</a>'+ORDER.map(function(k){var d=dept(k);return '<a href="'+cat(d.id)+'">'+ico(k)+d.t+'</a>'}).join('')+'<a href="/#corp">'+ico('biz')+'מתנות לעסקים</a><a href="/contact">'+ico('phone')+'צור קשר</a><a href="'+CART+'">'+ico('cart')+'לעגלה</a></nav></div>';
 var sp=document.createElement('div');sp.innerHTML=SPRITE;document.body.insertBefore(sp.firstChild,document.body.firstChild);
 var w=$('#wrapper')||document.body.firstChild;
 w.parentNode.insertBefore(top,w);
 $('#sg8Open').onclick=function(){$('#sg8Drawer').classList.add('on')};
 $('#sg8Drawer').onclick=function(e){if(e.target.id==='sg8Drawer'||e.target.closest('a'))$('#sg8Drawer').classList.remove('on')};
}
function footer(){
 var ft=document.createElement('div');ft.className='sg8';
 ft.innerHTML='<footer class="ft"><div class="w"><div class="cols">'
 +'<div><img src="'+IMG+'logo-light.svg" alt="Sheer Gifts שיר מתנות · מקום אחד, אלפי פריטים" style="height:120px;width:auto"><p style="margin-top:16px;color:rgb(255 255 255 / .7);font-size:15px">מרדכי אנילביץ 8, בני ברק<br>א׳–ה׳ 10:00–19:00 · ג׳ עד 16:00 · ה׳ גם 20:00–22:00<br><a href="tel:035700922">03-5700922</a></p></div>'
 +'<div><h4>מתנות</h4><ul><li><a href="'+cat(422536)+'">מתנות מעוצבות</a></li><li><a href="'+cat(403465)+'">קייטרינג בוטיק</a></li><li><a href="'+cat(422572)+'">חגים</a></li><li><a href="/#corp">מתנות לעסקים</a></li></ul></div>'
 +'<div><h4>לבית</h4><ul><li><a href="'+cat(422574)+'">כלי בית</a></li><li><a href="'+cat(422573)+'">יודאיקה</a></li><li><a href="'+cat(422499)+'">אקססוריז לבית</a></li><li><a href="'+cat(423383)+'">תינוקות</a></li></ul></div>'
 +'<div><h4>מידע ושירות</h4><ul><li><a href="/contact">צור קשר</a></li><li><a href="/pages/49332">מדיניות משלוחים</a></li><li><a href="/pages/49331">מדיניות פרטיות</a></li><li><a href="/pages/49380">הצהרת נגישות</a></li></ul></div>'
 +'</div><div class="bot"><span>© שיר מתנות</span><span>תשלום מאובטח · <a href="https://wa.me/97235700922">וואטסאפ</a> · <a href="https://www.instagram.com/sheer__gifts/" target="_blank" rel="noopener">אינסטגרם</a> · <a href="mailto:sheer.gifts.5@gmail.com">מייל</a></span></div></div></footer>';
 var bf=$('#bg_footer');if(bf)bf.parentNode.insertBefore(ft,bf.nextSibling);else document.body.appendChild(ft);
}

/* live products straight from the store's own pages */
function fetchDoc(u){return fetch(u,{credentials:'same-origin'}).then(function(r){var cs=((r.headers.get('content-type')||'').match(/charset=([\w-]+)/i)||[])[1]||document.characterSet||'utf-8';return r.arrayBuffer().then(function(b){return new DOMParser().parseFromString(new TextDecoder(cs).decode(b),'text/html')})})}
function items(d){return $$('.layout_list_item',d).map(function(x){var a=$('a[href*="/items/"]',x),im=$('img',x),h=$('h3',x),p=$('p.price',x);
  var price=p?(p.textContent.replace(/[^\d.,]/g,'').replace(/,/g,'')):'';
  return {href:a?a.getAttribute('href').trim():'#',img:im?(im.getAttribute('src')||im.getAttribute('data-src')||''):'',n:h?h.textContent.trim():'',p:price,c:x.getAttribute('data-category-title')||''}}).filter(function(x){return x.n})}
var MEM={};function load(id){if(MEM[id])return MEM[id];var k='sg8r'+id;try{var c=JSON.parse(localStorage.getItem(k)||'null');if(c&&Date.now()-c.t<108e5&&c.l&&c.l.length)return MEM[id]=Promise.resolve(c.l)}catch(e){}return MEM[id]=fetchDoc('/'+id).then(items).then(function(l){try{localStorage.setItem(k,JSON.stringify({t:Date.now(),l:l.slice(0,16)}))}catch(e){}return l},function(e){delete MEM[id];throw e})}
function near(el,fn){if(!el||!('IntersectionObserver' in window))return fn();var io=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){io.disconnect();fn()}},{rootMargin:'700px 0px'});io.observe(el)}
function card(p,badge,sub){return '<a class="pc" href="'+esc(p.href)+'"><div class="top">'+(badge?'<span class="bd '+(badge[1]||'')+'">'+badge[0]+'</span>':'<span></span>')+'<span class="sb">'+esc(sub||'')+'</span></div><div class="im"><img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy"></div><h3>'+esc(p.n)+'</h3><div class="pr"><small>₪</small>'+(p.p?Number(p.p).toLocaleString('he-IL'):'')+'</div><span class="cta">לפרטים ורכישה <svg width="22" height="12"><use href="#ar"/></svg></span></a>'}
function rail(el,id,badge,sub,n){var r=$('#'+el);if(!r)return;r.innerHTML='<p style="padding:20px;color:#6C6A66">טוען מוצרים מהחנות…</p>';
 near(r.closest('section')||r,function(){load(id).then(function(list){r.innerHTML=list.slice(0,n||12).map(function(p){return card(p,badge,sub)}).join('')||'';if(!list.length)r.closest('section').hidden=true})
 .catch(function(){r.closest('section').hidden=true})})}
function arrows(){$$('.sg8 .arw').forEach(function(a){var r=$('#'+a.dataset.for);if(!r)return;var b=a.querySelectorAll('button'),st=function(){return r.clientWidth*.8};b[0].onclick=function(){r.scrollBy({left:st(),behavior:'smooth'})};b[1].onclick=function(){r.scrollBy({left:-st(),behavior:'smooth'})}})}

function home(){
 H.classList.add('sg8-home');
 var m=document.createElement('div');m.className='sg8';m.innerHTML=HOME.replace(/\{IMG\}/g,IMG);
 var main=$('#main')||$('#bg_middle');main.insertBefore(m,main.firstChild);
 $('#tiles').innerHTML=ORDER.map(function(k){var d=dept(k);return '<a class="tile" href="'+cat(d.id)+'"><span class="c">'+ico(k)+'</span><b>'+d.t+'</b><span>'+SUBT[k]+'</span></a>'}).join('')
  +'<a class="tile" href="https://wa.me/97235700922"><span class="c">'+ico('designed')+'</span><b>להרכיב מתנה</b><span>נרכיב איתכם בוואטסאפ</span></a><a class="tile dark" href="/search/?q=_"><span class="c">'+ico('all')+'</span><b>כל המוצרים</b><span>חיפוש בכל החנות</span></a>';
 var BUD=[['0-250','עד','250','מארז קטן ומפנק'],['250-500','250 עד','500','מארז שמרשים'],['500-800','500 עד','800','מארז מושקע'],['800-','מעל','800','מארז יוקרתי']];
 var tl=$('#tiles');if(tl){var bs=document.createElement('section');bs.className='sec';bs.innerHTML='<div class="sh"><div><span class="k">מארזים לפי תקציב</span><h2>כמה תרצו להשקיע?</h2></div><a class="all" href="/?packs=1">לכל המארזים המוכנים</a></div><div class="bud">'+BUD.map(function(x){return '<a href="/?packs=1&budget='+x[0]+'"><small>'+x[1]+'</small><b>'+x[2]+'<i>₪</i></b><span>'+x[3]+'</span></a>'}).join('')+'</div>';var ts=tl.closest('section');ts.parentNode.insertBefore(bs,ts.nextSibling)}
 rail('rD',422536,['מעוצב בחנות','g'],'מארז מעוצב');rail('rK',422574,null,'כלי בית');rail('rB',423383,null,'תינוקות');rail('rJ',422573,null,'יודאיקה');
 camp();
 // campaign banner: see camp() below
 var n=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jerusalem'})),dy=n.getDay(),mm=n.getHours()*60+n.getMinutes(),o=$('#open');
 if(o)o.textContent=(dy<=4&&((mm>=600&&mm<(dy===2?960:1140))||(dy===4&&mm>=1200&&mm<1320)))?'פתוח עכשיו':'סגור עכשיו';
 arrows();
}
/* ---------- shared bits for the inner pages ---------- */
function deptOf(id){var D=null,sub=null;DEPTS.forEach(function(d){if(d.id===id)D=d;d.subs.forEach(function(s){if(s[1]===id){D=d;sub=s[0]}})});return {D:D,sub:sub}}
function idOf(h){return +(((h||'').match(/^(?:https?:\/\/[^\/]+)?\/(\d+)/)||[])[1]||0)}
function konCrumbs(){return $$('#bread_crumbs li').map(function(li,i){var a=$('a',li);return [i===0?'/':(a?a.getAttribute('href').trim():''),li.textContent.replace(/\s+/g,' ').trim()]}).filter(function(x){return x[1]})}
function crumbs(list){return '<nav class="crumbs" aria-label="מיקום באתר">'+list.map(function(x,i){var last=i===list.length-1;return (i?ico('chev'):'')+(x[0]&&!last?'<a href="'+esc(x[0])+'">'+esc(x[1])+'</a>':'<span>'+esc(x[1])+'</span>')}).join('')+'</nav>'}
var ARW='<button aria-label="הקודם"><svg width="18" height="10" style="transform:scaleX(-1)"><use href="#ar"/></svg></button><button aria-label="הבא"><svg width="18" height="10"><use href="#ar"/></svg></button>';
function svcBlock(){return '<div class="svc"><div><span class="c">'+ico('designed')+'</span><p><b>אריזת מתנה</b><span>בצלופן או בקופסת יוקרה</span></p></div><div><span class="c">'+ico('card')+'</span><p><b>כרטיס ברכה</b><span>עם הנוסח שלכם</span></p></div><div><span class="c">'+ico('truck')+'</span><p><b>משלוחים</b><span>שליחויות, או משלוח מיוחד למארזים</span></p></div><div><span class="c">'+ico('store')+'</span><p><b>החנות בבני ברק</b><span>מרדכי אנילביץ 8</span></p></div></div>'}
function helpBlock(){return '<div class="help"><span class="c">'+ico('designed')+'</span><div><h2>לא בטוחים מה לבחור?</h2><p>תכתבו לנו ונעזור לבחור לפי האירוע והתקציב, או שנרכיב איתכם מתנה.</p></div><div class="bt"><a href="https://wa.me/97235700922">להרכיב מתנה</a><a href="https://wa.me/97235700922">לשאול בוואטסאפ</a></div></div>'}
function fmt(n){n=Number(n);return isNaN(n)?'':n.toLocaleString('he-IL',{maximumFractionDigits:2})}

/* ---------- category and search pages: the v8 layout, filled with the store's products ---------- */
function category(){
 H.classList.add('sg8-catpage');
 var search=/search_results/.test(document.body.className);
 var U=new URL(location.href),q=U.searchParams.get('q')||'',order=U.searchParams.get('order')||'',cur=+U.searchParams.get('page')||1;
 var id=idOf(location.pathname),dd=deptOf(id),D=dd.D,sub=dd.sub;
 var kh=$('#layout_x_category h1'),bc=konCrumbs();
 var title=search?'תוצאות עבור "'+q+'"':(sub||(D&&D.id===id&&D.t)||(kh&&kh.textContent.trim())||(bc.length?bc[bc.length-1][1]:''));
 var list=items(document);
 var BG=search&&(U.searchParams.get('budget')||'').match(/^(\d+)-(\d*)$/),bmin=BG?+BG[1]:0,bmax=BG&&BG[2]?+BG[2]:Infinity,done=false;
 if(BG){title=bmax===Infinity?'מתנות מעל '+bmin+' ₪':(bmin?'מתנות '+bmin+'–'+bmax+' ₪':'מתנות עד '+bmax+' ₪');H.classList.add('sg8-bud')}
 var m=(document.body.textContent||'').match(/תוצאות:\s*([\d,]+)/),total=m?+m[1].replace(/,/g,''):0;
 var last=Math.max.apply(null,[cur].concat($$('.pagination a').map(function(a){var x=(a.getAttribute('href')||'').match(/page=(\d+)/);return x?+x[1]:1})));
 if(!total&&last===1)total=list.length;
 var de=$('.category_desc'),desc=de?de.innerHTML.trim():'';
 var subs=[];
 if(D&&!search)subs=[[cat(D.id),'הכל',!sub]].concat(D.subs.map(function(s){return [cat(s[1]),s[0],s[0]===sub]}));
 else if(!search)subs=$$('.element_category_filter a').filter(function(a){return idOf(a.getAttribute('href'))}).map(function(a){return [a.getAttribute('href'),a.textContent.trim(),false]});
 var SORT=[['','מומלץ'],['down_created_at','חדש באתר'],['up_price','מחיר: מהנמוך לגבוה'],['down_price','מחיר: מהגבוה לנמוך']];
 var pageUrl=function(n){var u=new URL(location.href);u.searchParams.set('page',n);return u.pathname+u.search};
 var sortUrl=function(v){var u=new URL(location.href);u.searchParams.delete('page');if(v)u.searchParams.set('order',v);else u.searchParams.delete('order');return u.pathname+u.search};
 var img=BG?IMG+'dh-designed.webp':search?IMG+'10.webp':(D?IMG+'dh-'+D.k+'.webp':IMG+'10.webp');
 var crumbList=BG?[['/','דף הבית'],['','קנייה לפי תקציב']]:search?[['/','דף הבית'],['','חיפוש']]:bc;
 var lead=BG?'מבחר מכל החנות בטווח המחיר':search?'מוצרים שמתאימים לחיפוש':(D&&!sub&&D.id===id?D.line:'');
 var box=document.createElement('div');box.className='sg8 sg8-cat';
 box.innerHTML='<div class="w">'+crumbs(crumbList)
  +'<section class="dh"><img src="'+img+'" alt=""><div class="t">'+(D&&!search?'<span class="ic">'+ico(D.k)+'</span>':'')+'<small>'+esc(BG?'קנייה לפי תקציב':search?'חיפוש באתר':(D?D.t:'שיר מתנות'))+'</small><h1>'+esc(title)+'</h1>'+(lead?'<p>'+esc(lead)+'</p>':'')+'</div></section>'
  +(subs.length>1?'<nav class="subs" aria-label="תת-מחלקות">'+subs.map(function(s){return '<a href="'+esc(s[0])+'"'+(s[2]?' class="on"':'')+'>'+esc(s[1])+'</a>'}).join('')+'</nav>':'')
  +'<div class="lay"><aside class="flt" id="sg8Flt" aria-label="מיון וסינון"><button class="shut" id="sg8Shut" aria-label="סגירה">'+ico('x')+'</button><h3>מיון וסינון</h3>'
  +'<div class="fg"><h3>מיון</h3>'+SORT.map(function(s){return '<label><input type="radio" name="sg8o" value="'+s[0]+'"'+(s[0]===order?' checked':'')+'>'+s[1]+'</label>'}).join('')+'</div>'
  +(subs.length>1?'<div class="fg"><h3>'+esc(D?D.t:'מחלקות')+'</h3>'+subs.map(function(s){return '<a class="lnk'+(s[2]?' on':'')+'" href="'+esc(s[0])+'">'+esc(s[1])+'</a>'}).join('')+'</div>':'')
  +'<button class="apply" id="sg8Apply">הצגת המוצרים</button></aside><div class="scrim" id="sg8Scrim"></div>'
  +'<section aria-label="מוצרים"><div class="bar2"><span class="n" id="sg8Count"></span><div class="r"><button class="fbtn" id="sg8FOpen">'+ico('filter')+'מיון וסינון</button><select class="sort" id="sg8Sort" aria-label="מיון">'+SORT.map(function(s){return '<option value="'+s[0]+'"'+(s[0]===order?' selected':'')+'>'+s[1]+'</option>'}).join('')+'</select></div></div>'
  +'<div class="g8grid" id="sg8Grid"></div><div class="more" id="sg8More"></div></section></div>'
  +(desc?'<section class="sec"><details class="about"><summary>על '+esc(title)+'</summary><div class="in">'+desc+'</div></details></section>':'')
  +'<section class="sec">'+helpBlock()+'</section><section class="sec">'+svcBlock()+'</section></div>';
 var main=$('#main')||$('#bg_middle');main.insertBefore(box,main.firstChild);
 var grid=$('#sg8Grid'),more=$('#sg8More'),next=cur+1,busy=false;
 function draw(){
  $('#sg8Count').innerHTML='';
  if(!list.length){grid.innerHTML='';more.innerHTML='<div class="empty" style="width:100%"><h2>לא מצאנו מוצרים כאלה</h2><p>'+(search?'נסו מילה אחרת, או כתבו לנו ונבדוק מה יש בחנות.':'כתבו לנו ונבדוק מה יש בחנות.')+'</p><a href="https://wa.me/97235700922">לשאול בוואטסאפ</a></div>';return}
  grid.innerHTML=list.map(function(p){return card(p,null,p.c)}).join('');
  more.innerHTML=next<=last&&!done?'<button id="sg8MoreB">להציג עוד</button>':'';
 }
 /* budget: the store is sorted by price, high to low, so jump to the first page in range and stop below the bottom */
 var inR=function(x){var v=+x.p;return v>0&&v>=bmin&&v<=bmax};
 var take=function(arr){if(arr.some(function(x){var v=+x.p;return v>0&&v<bmin}))done=true;return arr.filter(inR)};
 var pg=function(n){return n===1?Promise.resolve(items(document)):fetchDoc(pageUrl(n)).then(items)};
 if(BG){list=[];grid.innerHTML='<p style="padding:20px;color:#6C6A66">טוען מתנות בתקציב…</p>';
  var lo=1,hi=last,start=1;
  var find=function(){if(lo>hi)return Promise.resolve(start);var mid=(lo+hi)>>1;return pg(mid).then(function(a){var low=a.length?+a[a.length-1].p:0;if(low<=bmax){start=mid;hi=mid-1}else lo=mid+1;return find()})};
  var fill=function(n){return pg(n).then(function(a){list=list.concat(take(a));next=n+1;if(!a.length)done=true;if(!done&&list.length<12&&next<=last)return fill(next)})};
  (bmax<Infinity?find():Promise.resolve(1)).then(function(st){return fill(st)}).then(draw).catch(draw);
 } else draw();
 /* big departments show no total: count it from the last page */
 /* (the total is not shown, so the last page is no longer fetched: it cost ~600KB on every category view) */
 more.addEventListener('click',function(e){if(e.target.id!=='sg8MoreB'||busy)return;busy=true;e.target.textContent='טוען…';
  fetchDoc(pageUrl(next)).then(function(d){var a=items(d);list=list.concat(BG?take(a):a);if(BG&&!a.length)done=true;next++;busy=false;draw()}).catch(function(){busy=false;e.target.textContent='להציג עוד'})});
 var go2=function(v){location.href=sortUrl(v)};
 $('#sg8Sort').onchange=function(e){go2(e.target.value)};
 $('#sg8Flt').addEventListener('change',function(e){if(e.target.name==='sg8o')go2(e.target.value)});
 var sheet=function(on){$('#sg8Flt').classList.toggle('on',on);$('#sg8Scrim').classList.toggle('on',on)};
 $('#sg8FOpen').onclick=function(){sheet(true)};
 [$('#sg8Shut'),$('#sg8Apply'),$('#sg8Scrim')].forEach(function(b){b.onclick=function(){sheet(false)}});
 return D&&D.k;
}

/* ---------- product page: the v8 layout; the store's own buy buttons and add-ons are moved into it ---------- */
function item(){
 var im=$('#item_main');if(!im)return null;
 H.classList.add('sg8-item');
 var bc=konCrumbs(),catC=null;for(var i=bc.length-1;i>0;i--)if(idOf(bc[i][0])){catC=bc[i];break}
 var D=null;bc.forEach(function(c){var x=deptOf(idOf(c[0]));if(x.D&&!D)D=x.D});
 var title=(($('#item_current_title')||{}).textContent||document.title).trim();
 var lead=(($('#item_current_sub_title')||{}).textContent||'').trim();
 var pv=$('#item_show_price .price_value'),price=pv?(pv.getAttribute('content')||pv.textContent.replace(/[^\d.]/g,'')):'';
 var ov=$('#item_show_price .origin_price_value, #item_show_price .price_before_value, #item_show_price del, #item_show_price s'),old=ov?ov.textContent.replace(/[^\d.]/g,''):'';
 var seen={},imgs=$$('#lightSlider li').filter(function(li){return !li.classList.contains('clone')}).map(function(li){var g=$('img',li);return g&&(g.getAttribute('src')||g.getAttribute('data-src'))}).filter(function(s){if(!s||seen[s])return false;seen[s]=1;return true});
 if(!imgs.length){var g0=$('#item_show_carousel img');if(g0)imgs=[g0.src]}
 var sv=$('#item_show_lowest_shipping'),shipT=sv?sv.textContent.replace(/\s+/g,' ').trim():'';
 var dv=$('.item_delivery_time'),delT=dv?dv.textContent.replace(/\s+/g,' ').replace(/\s+,/g,',').trim():'';
 var ed=$('#item_details [class*="editor_plugin_"]'),edH=ed?ed.innerHTML:'';
 var wa=$('.link_ask_about_whatsapp'),wh=wa?wa.getAttribute('href')||'':'',waH=/wa\.me|whatsapp/.test(wh)?wh:'https://wa.me/97235700922?text='+encodeURIComponent('שלום, יש לי שאלה על: '+title);
 var cl=bc.slice();if(!cl.length||cl[cl.length-1][1]!==title)cl.push(['',title]);
 var x=document.createElement('div');x.className='sg8 sg8-pd';
 x.innerHTML='<div class="w">'+crumbs(cl)
  +'<div class="pd"><div class="gal" id="sg8Gal"><div class="main" id="sg8GMain"></div>'+(imgs.length>1?'<div class="th">'+imgs.map(function(s,i){return '<button type="button" data-i="'+i+'" aria-label="תמונה '+(i+1)+'"><img src="'+esc(s)+'" alt="" loading="lazy"></button>'}).join('')+'</div>':'')+'</div>'
  +'<div class="bx">'+(catC?'<span class="g8sub">'+esc(catC[1])+'</span>':'')+'<h1>'+esc(title)+'</h1>'+(lead?'<p class="lead">'+esc(lead)+'</p>':'')
  +'<div class="g8price"><small>₪</small>'+fmt(price)+(old&&+old>+price?'<s>₪'+fmt(old)+'</s>':'')+'</div>'
  +'<div class="tags"><span>'+ico('truck')+'שליחויות לכל הארץ · משלוח מיוחד · איסוף עצמי מהחנות</span></div>'
  +'<a class="g8rate" href="'+GMAP+'" target="_blank" rel="noopener">'+stars()+'<b>4.8</b> בגוגל · 43 ביקורות של לקוחות</a>'
  +'<div class="g8box" id="sg8Box"></div>'
  +'<div class="acc">'
  +'<details open><summary>'+ico('truck')+'משלוח ואיסוף</summary><div class="in"><ul class="dl">'
  +'<li><b>שליחויות לכל הארץ</b><span>3–7 ימי עסקים, לא כולל זמן הכנה. המחיר לפי העיר</span></li>'
  +'<li><b>משלוח מיוחד</b><span>המחיר לפי גודל העיצוב והכתובת</span></li>'
  +'<li><b>איסוף עצמי מהחנות</b><span>מרדכי אנילביץ 8, בני ברק</span></li>'
  +(delT?'<li><b>זמן הכנה</b><span>'+esc(delT.replace(/^זמן אספקה:\s*/,''))+'</span></li>':'')
  +'</ul>'+(edH?'<div class="more">'+edH+'</div>':'')+'</div></details>'
  +'<details><summary>'+ico('designed')+'אריזה וברכה</summary><div class="in"><ul class="dl">'
  +'<li><b>מארז פתוח בצלופן</b><span>המוצרים מסודרים על מגש או בסלסלה, עטופים בצלופן שקוף עם סרט</span></li>'
  +'<li><b>מארז בקופסת יוקרה</b><span>המוצרים מסודרים בקופסה מעוצבת, עם סרט וגימור יוקרתי</span></li>'
  +'<li><b>כרטיס ברכה</b><span>כרטיס ברכה מעוצב. את הנוסח כותבים בעגלה</span></li></ul></div></details>'
  +(lead?'<details><summary>'+ico('card')+'על המוצר</summary><div class="in"><p>'+esc(lead)+'</p></div></details>':'')
  +'<details><summary>'+ico('chat')+'שאלה על המוצר?</summary><div class="in"><p>נשמח לעזור, גם בהתאמה לאירוע ולתקציב. <a href="'+esc(waH)+'">לכתוב לנו בוואטסאפ</a> או להתקשר <a href="tel:035700922">03-5700922</a>.</p></div></details></div>'
  +'<div class="shop"><img src="'+IMG+'10.webp" alt="החנות של שיר מתנות בבני ברק"><div><small>רוצים לראות מקרוב?</small><b>בואו לחנות בבני ברק</b><span>מרדכי אנילביץ 8 · א׳–ה׳ 10:00–19:00 · ג׳ עד 16:00 · ה׳ גם 20:00–22:00</span></div></div>'
  +'</div></div>'
  +(catC?'<section class="sec" id="sg8SameS"><div class="sh"><div><span class="k">מאותו מדף</span><h2>עוד '+esc(catC[1])+'</h2></div><div class="arw" data-for="sg8Same">'+ARW+'</div></div><div class="rail" id="sg8Same"></div></section>':'')
  +'<section class="sec">'+svcBlock()+'</section></div>';
 im.parentNode.insertBefore(x,im);
 var box=$('#sg8Box'),up=$('.wrap_show_upgrades_top',im),mp=$('.main_price_and_btn',im);
 if(mp)box.appendChild(mp);else box.hidden=true;
 /* the same 3 add-ons are attached to every product in the store, so they look random:
    hide those; add-ons set specially for a product still show */
 if(up){var GEN=/פרלינים|דיפיוזר|פסגות מרלו/;
  $$('label.checkbox',up).forEach(function(l){var t=$('.item_upgrades_with_images_title',l);if(t&&GEN.test(t.textContent)){var i=$('input',l);if(i)i.checked=false;l.remove()}});
  $$('.item_upgrades_with_images, [id^=item_upgrades]',up).forEach(function(g){if(!$('input,select',g))g.style.display='none'})}
 if(up&&$('input,select',up))box.appendChild(up);else if(up)up.style.display='none';
 /* gift wrap: the store's real "אריזת מתנה" upgrade, shown as two option cards like the mockup */
 var wrapT=$$('#sg8Box .upgrades_form_fields .upgrade_topic_title').filter(function(t){return /אריזת מתנה/.test(t.textContent)})[0];
 if(wrapT){var grp=wrapT.parentNode;grp.classList.add('g8wrap');
  wrapT.innerHTML='<span class="c">'+ico('designed')+'</span><b>אריזת מתנה וכרטיס ברכה</b><small>לא חובה · את נוסח הברכה כותבים בעגלה</small>';
  $$('label',grp).forEach(function(l){var i=$('input',l);if(!i)return;var p=+i.getAttribute('data-price')||0;
   l.innerHTML='';l.appendChild(i);l.insertAdjacentHTML('beforeend','<b>'+esc(i.getAttribute('data-title')||i.value)+'</b><span>'+(p?'+ ₪'+fmt(p):'ללא תוספת תשלום')+'</span>');
   /* a second click on the chosen card cancels it (so "no wrap" is always possible) */
   var was=false;l.addEventListener('mousedown',function(){was=i.checked});l.addEventListener('touchstart',function(){was=i.checked},{passive:true});
   l.addEventListener('click',function(e){if(was&&e.target===i){i.checked=false;was=false;i.dispatchEvent(new Event('change',{bubbles:true}))}})})}
 else if(mp){var gl=document.createElement('div');gl.className='giftline';gl.innerHTML='<span class="c">'+ico('card')+'</span><b>כרטיס ברכה</b><small>את נוסח הברכה כותבים בעגלה</small>';box.appendChild(gl)}
 /* the store's quantity box shows 0 until used; show 1 like the real starting amount */
 setInterval(function(){$$('#sg8Box .amount_feed input').forEach(function(i){if(document.activeElement!==i&&(i.value==='0'||i.value===''))i.value='1'})},400);
 /* full-size photo for the big image (the store's "large" is only 375px wide) */
 var big=function(s){return String(s).replace('/large/','/original/')};
 function show(i){$('#sg8GMain').innerHTML=imgs[i]?'<img src="'+esc(big(imgs[i]))+'" alt="'+esc(title)+'">':'';$$('#sg8Gal .th button').forEach(function(b,j){b.classList.toggle('on',j===i)})}
 var cur=0;var show0=show;show=function(i){cur=i;show0(i);var m=$('#sg8GMain');if(m&&imgs[i])m.insertAdjacentHTML('beforeend','<span class="zh" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>להגדלה</span>')};
 $('#sg8Gal').onclick=function(e){var b=e.target.closest('[data-i]');if(b){show(+b.dataset.i);return}if(e.target.closest('#sg8GMain')&&imgs[cur])zoomOpen(cur)};show(0);
 /* desktop: magnify under the mouse */
 var gm=$('#sg8GMain');if(gm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  gm.addEventListener('mousemove',function(e){var im=gm.querySelector('img');if(!im)return;var r=gm.getBoundingClientRect();im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';im.style.transform='scale(2.2)';gm.classList.add('zm')});
  gm.addEventListener('mouseleave',function(){var im=gm.querySelector('img');if(im){im.style.transform='';im.style.transformOrigin=''}gm.classList.remove('zm')})}
 /* full screen viewer: arrows, swipe, tap to zoom, Esc to close */
 function zoomOpen(i){var z=document.createElement('div');z.className='sg8 sg8-zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label','הגדלת תמונה');
  z.innerHTML='<button type="button" class="zx" aria-label="סגירה">×</button>'+(imgs.length>1?'<button type="button" class="zp" aria-label="התמונה הקודמת">›</button><button type="button" class="zn" aria-label="התמונה הבאה">‹</button><span class="zc"></span>':'')+'<div class="zs"><img alt="'+esc(title)+'"></div>';
  document.body.appendChild(z);document.documentElement.classList.add('sg8-zoom-on');
  var im=z.querySelector('img'),st=z.querySelector('.zs'),k=i,on=false;
  var set=function(n){k=(n+imgs.length)%imgs.length;on=false;st.classList.remove('on');im.style.transform='';im.src=big(imgs[k]);var c=z.querySelector('.zc');if(c)c.textContent=(k+1)+' / '+imgs.length};
  var close=function(){z.remove();document.documentElement.classList.remove('sg8-zoom-on');document.removeEventListener('keydown',key)};
  var key=function(e){if(e.key==='Escape')close();else if(e.key==='ArrowLeft')set(k+1);else if(e.key==='ArrowRight')set(k-1)};
  document.addEventListener('keydown',key);
  z.addEventListener('click',function(e){if(e.target.closest('.zx'))return close();if(e.target.closest('.zn'))return set(k+1);if(e.target.closest('.zp'))return set(k-1);
   if(e.target===im){on=!on;st.classList.toggle('on',on);if(on){var r=im.getBoundingClientRect();im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';im.style.transform='scale(2.5)'}else im.style.transform='';return}
   if(e.target===z||e.target===st)close()});
  im.addEventListener('mousemove',function(e){if(!on)return;var r=st.getBoundingClientRect();im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'});
  var sx=null,sy=0;st.addEventListener('touchstart',function(e){if(e.touches.length===1&&!on){sx=e.touches[0].clientX;sy=e.touches[0].clientY}else sx=null},{passive:true});
  st.addEventListener('touchmove',function(e){if(!on||e.touches.length!==1)return;var t=e.touches[0],r=st.getBoundingClientRect();im.style.transformOrigin=((t.clientX-r.left)/r.width*100)+'% '+((t.clientY-r.top)/r.height*100)+'%';e.preventDefault()},{passive:false});
  st.addEventListener('touchend',function(e){if(sx===null||imgs.length<2)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))set(dx>0?k+1:k-1)});
  set(i);z.querySelector('.zx').focus()}
 if(catC){var me=(location.pathname.match(/\/items\/(\d+)/)||[])[1],r=$('#sg8Same');r.innerHTML='<p style="padding:20px;color:#6C6A66">טוען מוצרים מהחנות…</p>';
  near(r,function(){load(idOf(catC[0])).then(function(list){list=list.filter(function(p){return !me||p.href.indexOf('/items/'+me)<0}).slice(0,12);r.innerHTML=list.map(function(p){return card(p,null,catC[1])}).join('');if(!list.length)$('#sg8SameS').hidden=true}).catch(function(){$('#sg8SameS').hidden=true})})}
 arrows();
 var bar=document.createElement('div');bar.className='sg8';bar.innerHTML='<div class="mbar" id="sg8Bar"><span class="p"><small>₪</small>'+fmt(price)+'</span><button type="button" class="g8btn ink" id="sg8BarB">'+ico('cart')+'הוספה לעגלה</button></div>';document.body.appendChild(bar);
 $('#sg8BarB').onclick=function(){var b=$('#sg8Box .commit_to_real')||$('#sg8Box #big_buy_now_link');if(b){b.scrollIntoView({block:'center',behavior:'smooth'});b.click()}};
 if(mp&&window.IntersectionObserver)new IntersectionObserver(function(en){var e=en[0];$('#sg8Bar').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)}).observe(mp);
 return D&&D.k;
}

/* ---------- the store's newsletter form, in the v8 look ---------- */
function newsletter(){
 var f=$('form.footer_newsletter');if(!f)return;
 var g=f.parentNode;g.classList.add('sg8','sg8-nl');
 var b=$('.contact_btn',f);if(b)b.textContent='להצטרפות';
 var t=$('.contact_title2',f);if(t)t.textContent='הטבות ומבצעים מיוחדים לחברי המועדון.';
}

/* ---------- simple pages (policies, about), contact and the cart/checkout: a v8 title band, the store's content restyled ---------- */
function head(kicker,title,line,list){
 var x=document.createElement('div');x.className='sg8 sg8-ph';
 x.innerHTML='<div class="w">'+(list?crumbs(list):'')+'<section class="ph"><div class="t"><small>'+esc(kicker)+'</small><h1>'+esc(title)+'</h1>'+(line?'<p>'+esc(line)+'</p>':'')+'</div><span class="c">'+ico('designed')+'</span></section></div>';
 var main=$('#main')||$('#bg_middle');main.insertBefore(x,main.firstChild);
}
function page(){
 H.classList.add('sg8-page');
 var bc=konCrumbs(),t=bc.length?bc[bc.length-1][1]:document.title.split(' - ')[0];
 head('שיר מתנות',t,'',bc);
}
function contact(){
 H.classList.add('sg8-contact');
 head('צור קשר','נשמח לעזור','אפשר לכתוב כאן, להתקשר, לשלוח וואטסאפ או לבוא לחנות בבני ברק.',[['/','דף הבית'],['','צור קשר']]);
 var d=$('#show_contact');if(d){var wa=document.createElement('div');wa.className='sg8 sg8-cwa';wa.innerHTML='<a class="cwa" href="https://wa.me/97235700922">'+WA+'לכתוב לנו בוואטסאפ</a>';d.appendChild(wa)}
}
function order(){
 H.classList.add('sg8-order');
 head('העגלה שלי','סיום ההזמנה','בודקים את המוצרים, בוחרים משלוח, ממלאים פרטים ומשלמים בצורה מאובטחת.',null);
 var mid=$('#layout_order .bg_layout_middle');
 /* the "maybe add" carousel goes under the whole checkout, so the sticky summary never covers it */
 var mvUp=function(){var up=$('#dynamic-carousel-client');if(up&&mid&&up.parentNode===mid)mid.parentNode.insertBefore(up,mid.nextSibling)};mvUp();setInterval(mvUp,700);
 /* pickup or delivery: the store's old script fills the address with "1" for pickup, we hide it and clean it after */
 var sel=$('#order_shipping_option_id'),sd=$('.shipping_details');
 if(sd&&!$('#sg8Pick')){var n=document.createElement('div');n.id='sg8Pick';n.className='sg8-pick';n.innerHTML='<b>איסוף עצמי מהחנות</b><span>מרדכי אנילביץ 8, בני ברק · א׳–ה׳ 10:00–19:00 · ג׳ עד 16:00 · ה׳ גם 20:00–22:00</span><span>נודיע לכם כשההזמנה מוכנה לאיסוף.</span>';sd.parentNode.insertBefore(n,sd)}
 var AD='#order_city,#order_street,#order_street_number,#order_apartment,#order_zip_code,#order_post_office_box,#order_note,#additional_input750532,#additional_input853081,#additional_input853082';
 /* pickup (17.12.26): the store now rejects the "1" address (zip "1" is invalid) and Konimbo's city module blocks the
    order while its hidden city picker still says "בחר עיר". For pickup we send the shop's own address and mark the city. */
 var SHOP={order_city:'בני ברק',order_street:'מרדכי אנילביץ',order_street_number:'8',order_zip_code:'5148037',order_apartment:'',order_post_office_box:''};
 var isPick=function(){var o=sel&&sel.options[sel.selectedIndex];return !!o&&/איסוף עצמי/.test(o.text)};
 var fillShop=function(){Object.keys(SHOP).forEach(function(id){var i=document.getElementById(id);if(i&&(i.value==='1'||i.value===''||/איסוף עצמי/.test(i.value)))i.value=SHOP[id]});
  var nt=$('#order_note');if(nt&&nt.value==='1')nt.value='';
  var cv=$('#city-picker span.konimbo-ui__search-select__value');if(cv&&cv.textContent.trim()==='בחר עיר'){cv.textContent='בני ברק';faked=1}};
 var faked=0,unfill=function(){if(!faked)return;faked=0;var cv=$('#city-picker span.konimbo-ui__search-select__value');if(cv&&cv.textContent.trim()==='בני ברק')cv.textContent='בחר עיר';
  Object.keys(SHOP).forEach(function(id){var i=document.getElementById(id);if(i&&SHOP[id]&&i.value===SHOP[id])i.value=''})};
 var mode=function(){if(!sel)return;var pick=isPick();H.classList.toggle('sg8-pickup',pick);
  if(pick)fillShop();else{unfill();$$(AD).forEach(function(i){if(i.value==='1'||(i.id==='order_city'&&/איסוף עצמי/.test(i.value)))i.value=''})}};
 document.addEventListener('submit',function(e){if(e.target&&e.target.id==='new_order'&&isPick())fillShop()},true);
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.payment_by_card_button,.payment_by_phone_button')&&isPick())fillShop()},true);
 if(sel){sel.addEventListener('change',function(){setTimeout(mode,30)});if(window.jQuery)jQuery(sel).on('change',function(){setTimeout(mode,30)})}
 setTimeout(mode,300);setInterval(mode,1500);
 /* clear summary: shipping, total and payments in plain words */
 var sm=$('#order_show_order_summery .summery');
 if(sm&&!$('#sg8Sum')){var box=document.createElement('div');box.id='sg8Sum';box.className='sg8-sum';var t=sm.querySelector('b');if(t&&t.nextSibling)sm.insertBefore(box,t.nextSibling);else sm.appendChild(box)}
 var nis=function(x){return (Math.round(x*100)/100).toLocaleString('he-IL')+' ₪'};
 var paint=function(){var box=$('#sg8Sum');if(!box)return;
  var sh=($('.dynamic_shipping')||{}).textContent||'',dp=($('.dynamic_payments')||{}).textContent||'';
  var m=sh.match(/^(.*?)\s*-\s*([\d.,]+)\s*₪/),shN=m?m[1].trim():sh.trim(),shP=m?+m[2].replace(/,/g,''):0;
  var pm=dp.match(/(\d+)\s*x\s*([\d.,]+)\s*=\s*([\d.,]+)/),tot=pm?+pm[3].replace(/,/g,''):0,np=pm?+pm[1]:1,per=pm?+pm[2].replace(/,/g,''):tot;
  var items=0;$$('.cartTable tbody tr.line_item_tr .col4').forEach(function(c){var v=+(c.textContent.replace(/[^\d.]/g,''));if(v)items+=v});
  var h='<div class="r"><span>מוצרים</span><b>'+nis(items||tot-shP)+'</b></div><div class="r"><span>'+esc(shN||'משלוח')+'</span><b>'+(shP?nis(shP):'חינם')+'</b></div><div class="r t"><span>סה״כ לתשלום</span><b>'+nis(tot)+'</b></div>'+(np>1?'<p class="np">ב-'+np+' תשלומים של '+nis(per)+'</p>':'');
  if(box.getAttribute('data-h')!==h){box.innerHTML=h;box.setAttribute('data-h',h)}};
 paint();setInterval(paint,800);
 /* interest table only matters when there is interest */
 var noInt=function(){if(!$('.interest_table'))return;H.classList.toggle('sg8-noint',!$$('.interest_by_payment_num .interest,.all_interest .interest').some(function(x){return /[1-9]/.test(x.textContent)}))};noInt();setInterval(noInt,1000);
 /* terms checkbox: a real label next to the buttons */
 var cd=$('#contract_description'),cb=$('#contract_checkbox');if(cd&&cb){cd.addEventListener('click',function(e){if(e.target===cd)cb.checked=!cb.checked})}
}

/* ---------- cart links: the store keeps the cart in the browser and only sees it when the
   flying-cart form is sent. A plain link to /orders/.../new shows an empty or old cart. ---------- */
var sgSub=0;
function goCart(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 var h=a.getAttribute('href')||'';if(!/\/orders\/sheergifts\/new(?:[#?]|$)/.test(h)||/cart_content/.test(h))return;
 var n=+((($('.total_all_items')||{}).textContent)||0),k=$('.special_cart div.checkout a');
 if(!n||!k||typeof window.submit_checkout!=='function')return;
 e.preventDefault();e.stopPropagation();if(sgGo)return;sgGo=1;setTimeout(function(){sgGo=0},8000);note('פותחים את העגלה…',0);
 if(!sgSub){sgSub=1;window.submit_checkout()}k.click()}
var sgGo=0;
/* add to cart: the store adds quietly, so customers tapped again and again. Now: one add per tap, and a clear message */
var noteT;function note(m,go){var t=$('#sg8Add');if(!t){var w=document.createElement('div');w.className='sg8';w.innerHTML='<div class="toast" id="sg8Add" role="status" aria-live="polite"><span></span><a href="'+CART+'">לקופה</a></div>';document.body.appendChild(w);t=$('#sg8Add')}
 t.firstChild.textContent=m;t.lastChild.hidden=!go;t.classList.add('on');clearTimeout(noteT);noteT=setTimeout(function(){t.classList.remove('on')},go?4500:8000)}
var addLock=0;function onAdd(e){var b=e.target.closest&&e.target.closest('.commit_to_real');if(!b)return;
 if(addLock){e.preventDefault();e.stopImmediatePropagation();return}
 var sig=function(){return $$('div.cart #main_cart table tbody tr').map(function(r){return r.getAttribute('data-id')+'*'+(($('.quantity',r)||{}).textContent||'')}).join('|')};
 var s0=sig(),me=(location.pathname.match(/\/items\/(\d+)/)||[])[1],bar=$('#sg8BarB');addLock=1;b.classList.add('sg8-busy');if(bar)bar.classList.add('sg8-busy');
 var tries=0,done=function(){addLock=0;b.classList.remove('sg8-busy');if(bar)bar.classList.remove('sg8-busy')};
 (function chk(){if(sig()!==s0){cartCount();note('נוסף לעגלה',1);return setTimeout(done,600)}
  if(++tries<20)return setTimeout(chk,100);
  if(me&&$('div.cart #main_cart tr[data-id^="item_id_'+me+'"]'))note('המוצר כבר בעגלה',1);done()})()}

/* which items are still on the site, from the store's own sitemap (kept for the visit) */
function liveIds(cb){var ok={};try{var c=sessionStorage.getItem('sg8ids');if(c){c.split(',').forEach(function(x){ok[x]=1});cb(ok);return}}catch(e){}
 var get=function(u){return fetch(u,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''})};
 get('/sitemap.xml').then(function(t){var n=(t.match(/sitemap\.xml\?page=\d+/g)||[]).length,p=0;if(!n)return cb(null);
  (function nx(){if(++p>n){var k=Object.keys(ok);if(k.length<500)return cb(null);try{sessionStorage.setItem('sg8ids',k.join(','))}catch(e){}return cb(ok)}
   get('/sitemap.xml?page='+p).then(function(x){if(x.indexOf('<loc>')<0)return cb(null);(x.match(/\/items\/\d+/g)||[]).forEach(function(m){ok[m.slice(7)]=1});setTimeout(nx,250)},function(){cb(null)})})()},function(){cb(null)})}

/* ---------- ready-made bundles (מארזים מוכנים): /?packs=1[&budget=a-b][&c=cat] ----------
   data: img/packs.json. "add to cart" puts every item in the store's own flying cart (find_id),
   the gift-wrap choice rides on the first item as its "אריזת מתנה" option. */
function packs(){
 H.classList.add('sg8-packs');
 var U=new URL(location.href),bg=(U.searchParams.get('budget')||'').match(/^(\d+)-(\d*)$/),fc=U.searchParams.get('c')||'הכל';
 var PR=[['כל המחירים',0,1e9],['עד 250 ₪',0,250],['250–500 ₪',250.01,500],['500–800 ₪',500.01,800],['מעל 800 ₪',800.01,1e9]],fp=0;
 if(bg){var lo=+bg[1],hi=bg[2]?+bg[2]:1e9;PR.forEach(function(p,i){if(Math.round(p[1])===lo&&(p[2]===hi||(hi===1e9&&p[2]===1e9)))fp=i});if(!fp)PR.push([hi===1e9?'מעל '+lo+' ₪':lo+'–'+hi+' ₪',lo+.01,hi]),fp=PR.length-1}
 var WR=[['מארז פתוח בצלופן','על מגש או בסלסלה, עם סרט',0,'wrap-cello.jpg'],['מארז בקופסת יוקרה','קופסה מעוצבת עם סרט',30,'wrap-box.jpg']];
 var VC={'בן':'#BFD8EE','בת':'#F2C9D3','ניטרלי':'#EFE6D6'},VN={'בן':'לבן','בת':'לבת','ניטרלי':'ניטרלי'};
 var SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">';
 var IC={sw:SV+'<path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',x:SV+'<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg>',plus:SV+'<path d="M12 5v14M5 12h14"/></svg>',undo:SV+'<path d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3"/></svg>',close:SV+'<path d="M6 6l12 12M18 6L6 18"/></svg>'};
 var main=$('#main')||$('#bg_middle');
 head('מארזים מוכנים','מתנה שלמה, מותאמת בדיוק לך','הרכבנו מארזים מפריטים שעל המדפים שלנו, והתאמנו אותם לפי סדרה, צבע וחומר. רוצים לשנות? מחליפים פריט, מורידים או מוסיפים, והמחיר מתעדכן מיד.',[['/','דף הבית'],['','מארזים מוכנים']]);
 var box=document.createElement('div');box.className='sg8 pk-page';
 box.innerHTML='<div class="pk-bar"><div class="w"><div class="pk-chips" id="pkC"></div><div class="pk-chips pk-pr" id="pkP"></div></div></div><div class="w"><p class="pk-count" id="pkN">טוען מארזים…</p><div class="pk-grid" id="pkG"></div></div>'
  +'<div class="pk-md" id="pkM" role="dialog" aria-modal="true" aria-labelledby="pkMt"><div class="pk-sh"><header><div style="flex:1"><h3 id="pkMt"></h3><p id="pkMp"></p></div><button class="pk-ic" id="pkMx" type="button" aria-label="סגירה">'+IC.close+'</button></header><div class="pk-opts" id="pkMo"></div></div></div>'
  +'<div class="pk-toast" id="pkT" role="status"></div>';
 var ph=$('.sg8-ph',main);main.insertBefore(box,ph?ph.nextSibling:main.firstChild);
 /* hide the store's own home-page content under us */
 [].forEach.call(main.children,function(e){if(e!==box&&e!==ph&&!e.contains(box))e.style.display='none'});
 fetch(IMG+'packs.json').then(function(r){return r.json()}).then(run).catch(function(){$('#pkN').textContent='לא הצלחנו לטעון את המארזים. נסו לרענן את הדף, או כתבו לנו בוואטסאפ.'});
 function run(D){
  var B=D.B,P=D.P,S=B.map(function(b){return {v:Object.keys(b.v)[0],cur:{},w:0}});
  var im=function(id){return P[id][2]};
  liveIds(function(ok){if(!ok)return;var bad=Object.keys(P).filter(function(id){return !ok[id]});
   if(!bad.length||bad.length>Object.keys(P).length*.3)return;
   var g=function(id){return !!ok[id]};
   B.forEach(function(b,i){Object.keys(b.v).forEach(function(k){var v=b.v[k];v.i=v.i.filter(function(x){return g(x[0])}).map(function(x){return [x[0],x[1].filter(g)]});v.a=v.a.filter(g);
    var c=S[i].cur[k];if(c)S[i].cur[k]=c.filter(function(x){return g(x.id)}).map(function(x){x.alt=x.alt.filter(g);return x})})});
   render()});
  function cur(i){var s=S[i],v=B[i].v[s.v];if(!s.cur[s.v])s.cur[s.v]=v.i.map(function(x){return {id:x[0],o:x[0],alt:x[1]}});return s.cur[s.v]}
  function orig(i){return B[i].v[S[i].v].i.reduce(function(a,x){return a+P[x[0]][1]},0)}
  function low(i){return Math.min.apply(null,Object.keys(B[i].v).map(function(k){return B[i].v[k].i.reduce(function(a,x){return a+P[x[0]][1]},0)}))}
  function edited(i){var v=B[i].v[S[i].v].i,c=cur(i);return c.length!==v.length||c.some(function(x,j){return x.id!==(v[j]||[])[0]})}
  function total(i){return cur(i).reduce(function(a,x){return a+P[x.id][1]},0)}
  function card(i){
   var b=B[i],s=S[i],c=cur(i),n=Math.max(1,Math.min(c.length,4)),ed=edited(i),vk=Object.keys(b.v),t=total(i),ot=orig(i),w=WR[s.w];
   var h='<article class="pk-bx" id="pk'+i+'"><div class="pk-ph n'+n+'">'+c.slice(0,4).map(function(x){return '<img loading="lazy" src="'+esc(im(x.id))+'" alt="'+esc(P[x.id][0])+'">'}).join('')+'</div><div class="pk-bd">'
    +'<div class="pk-tg"><span class="pk-tag">'+esc(b.c)+'</span>'+(ed?'<span class="pk-tag ed">שינית את המארז</span>':'')+'</div>'
    +'<h3>'+esc(b.t)+(vk.length>1?' · '+(s.v==='ניטרלי'?'בגוון ניטרלי':VN[s.v]):'')+'</h3><p class="pk-who">'+esc(b.w)+'</p>';
   if(vk.length>1)h+='<div class="pk-vr" role="group" aria-label="גרסה">'+vk.map(function(k){return '<button type="button" data-a="v" data-v="'+k+'" class="'+(k===s.v?'on':'')+'" aria-pressed="'+(k===s.v)+'"><i style="background:'+VC[k]+'"></i>'+VN[k]+'</button>'}).join('')+'</div>';
   h+='<ul class="pk-it">'+c.map(function(x,j){var p=P[x.id];return '<li class="'+(x.o?'':'nw')+'"><img loading="lazy" src="'+esc(im(x.id))+'" alt=""><a href="/items/'+x.id+'" target="_blank" rel="noopener">'+esc(p[0])+'</a><span class="pk-p">'+fmt(p[1])+' ₪</span><span class="pk-acts">'
     +(x.alt&&x.alt.length?'<button class="pk-ic" type="button" data-a="sw" data-j="'+j+'" aria-label="להחליף את '+esc(p[0])+'" title="להחליף">'+IC.sw+'</button>':'')
     +'<button class="pk-ic x" type="button" data-a="rm" data-j="'+j+'" aria-label="להוריד את '+esc(p[0])+'" title="להוריד">'+IC.x+'</button></span></li>'}).join('')+'</ul>'
    +'<button class="pk-add" type="button" data-a="add">'+IC.plus+'להוסיף פריט מתאים</button>'
    +'<p class="pk-why"><b>למה זה מתאים:</b> '+esc(b.y)+'</p>'
    +'<fieldset class="pk-wr"><legend>איך לארוז?</legend>'+WR.map(function(x,j){return '<label><input type="radio" name="pkw'+i+'" value="'+j+'" data-a="w"'+(j===s.w?' checked':'')+'><img src="'+IMG+x[3]+'" alt="" loading="lazy"><span><b>'+x[0]+'</b><small>'+(x[2]?'+ '+x[2]+' ₪':'ללא תוספת תשלום')+'</small></span></label>'}).join('')+'</fieldset>'
    +'<div class="pk-tot"><small>'+c.length+' פריטים'+(w[2]?' · כולל קופסה':'')+'</small><span>'+(ed&&t!==ot?'<s>'+fmt(ot+w[2])+' ₪</s>':'')+'<b>'+fmt(t+w[2])+' ₪</b></span></div>'
    +'<div class="pk-btns"><button class="pk-btn" type="button" data-a="cart"'+(c.length?'':' disabled')+'>'+ico('cart')+'הוספת המארז לעגלה</button><button class="pk-btn s" type="button" data-a="reset" '+(ed?'':'hidden')+' aria-label="להחזיר למארז המקורי" title="להחזיר למקור">'+IC.undo+'</button></div>'
    +'</div></article>';
   return h}
  function vis(i){var t=low(i);return B[i].v[S[i].v].i.length>0&&(fc==='הכל'||B[i].c===fc)&&t>=PR[fp][1]&&t<=PR[fp][2]}
  var lim=24;
  function render(){var ids=B.map(function(_,i){return i}).filter(vis).sort(function(a,b){return low(a)-low(b)});
   $('#pkG').innerHTML=ids.slice(0,lim).map(card).join('')||'<p class="pk-none">אין מארזים בטווח הזה. נסו תקציב אחר או תחום אחר.</p>';
   var mo=$('#pkMore');if(mo)mo.remove();if(ids.length>lim){mo=document.createElement('button');mo.type='button';mo.id='pkMore';mo.className='pk-more';mo.textContent='עוד '+(ids.length-lim)+' מארזים';mo.onclick=function(){lim+=24;render()};$('#pkG').parentNode.appendChild(mo)}
   $('#pkN').textContent=ids.length+' מארזים'+(fc==='הכל'?'':' ב'+fc)+(fp?' · '+PR[fp][0]:'')+' · מהמחיר הנמוך לגבוה'}
  function rr(i){var el=$('#pk'+i);if(el)el.outerHTML=card(i)}
  function url(){var u=new URL(location.href);if(fc==='הכל')u.searchParams.delete('c');else u.searchParams.set('c',fc);if(fp){var p=PR[fp];u.searchParams.set('budget',Math.round(p[1])+'-'+(p[2]===1e9?'':p[2]))}else u.searchParams.delete('budget');history.replaceState(null,'',u.pathname+u.search)}
  var cats=['הכל'];B.forEach(function(b){if(cats.indexOf(b.c)<0)cats.push(b.c)});if(cats.indexOf(fc)<0)fc='הכל';
  $('#pkC').innerHTML=cats.map(function(c){return '<button type="button" class="'+(c===fc?'on':'')+'">'+esc(c)+'</button>'}).join('');
  $('#pkP').innerHTML=PR.map(function(p,i){return '<button type="button" class="'+(i===fp?'on':'')+'">'+p[0]+'</button>'}).join('');
  $('#pkC').onclick=function(e){var b=e.target.closest('button');if(!b)return;$$('button',this).forEach(function(c){c.classList.toggle('on',c===b)});fc=b.textContent;lim=24;url();render()};
  $('#pkP').onclick=function(e){var b=e.target.closest('button');if(!b)return;fp=$$('button',this).indexOf(b);$$('button',this).forEach(function(c){c.classList.toggle('on',c===b)});lim=24;url();render()};
  var M=null,lastF=null;
  function openM(i,mode,j){var c=cur(i),v=B[i].v[S[i].v],inb=c.map(function(x){return x.id}),list,base=0;
   if(mode==='sw'){list=c[j].alt.filter(function(a){return inb.indexOf(a)<0});base=P[c[j].id][1];$('#pkMt').textContent='להחליף את: '+P[c[j].id][0];$('#pkMp').textContent='פריטים דומים מאותה מחלקה. המחיר מתעדכן לפי מה שתבחרו.'}
   else{list=v.a.filter(function(a){return inb.indexOf(a)<0});$('#pkMt').textContent='להוסיף למארז';$('#pkMp').textContent='פריטים שמתאימים למארז הזה.'}
   M={i:i,mode:mode,j:j};
   $('#pkMo').innerHTML=list.length?list.map(function(a){var d=P[a][1]-base;return '<button class="pk-op" type="button" data-id="'+a+'"><img loading="lazy" src="'+esc(im(a))+'" alt=""><span>'+esc(P[a][0])+'</span><b>'+fmt(P[a][1])+' ₪'+(mode==='sw'&&d?' <em>('+(d>0?'+':'−')+fmt(Math.abs(d))+' ₪)</em>':'')+'</b></button>'}).join(''):'<p>אין כרגע פריטים נוספים להציע.</p>';
   lastF=document.activeElement;$('#pkM').classList.add('on');$('#pkMx').focus()}
  function closeM(){$('#pkM').classList.remove('on');M=null;if(lastF&&document.body.contains(lastF))lastF.focus()}
  $('#pkMx').onclick=closeM;$('#pkM').onclick=function(e){if(e.target===this)closeM()};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&M)closeM()});
  $('#pkMo').onclick=function(e){var o=e.target.closest('.pk-op');if(!o||!M)return;var i=M.i,c=cur(i),id=o.dataset.id;
   if(M.mode==='sw'){c[M.j]={id:id,o:c[M.j].o,alt:c[M.j].alt.concat([c[M.j].id]).filter(function(a){return a!==id})};toast('הפריט הוחלף. המחיר עודכן.')}
   else{c.push({id:id,o:null,alt:[]});toast('הפריט נוסף למארז.')}
   closeM();rr(i)};
  $('#pkG').addEventListener('change',function(e){var t=e.target;if(t.dataset.a!=='w')return;var i=+t.closest('.pk-bx').id.slice(2);S[i].w=+t.value;rr(i)});
  $('#pkG').onclick=function(e){var t=e.target.closest('button[data-a]');if(!t)return;var i=+t.closest('.pk-bx').id.slice(2),a=t.dataset.a,c=cur(i);
   if(a==='v'){S[i].v=t.dataset.v;rr(i)}
   else if(a==='sw')openM(i,'sw',+t.dataset.j);
   else if(a==='add')openM(i,'add');
   else if(a==='rm'){var nm=P[c[+t.dataset.j].id][0];c.splice(+t.dataset.j,1);rr(i);toast('הורדנו את "'+nm+'"')}
   else if(a==='reset'){delete S[i].cur[S[i].v];rr(i);toast('המארז חזר למקור.')}
   else if(a==='cart')toCart(i)};
  function toCart(i){var c=cur(i),w=WR[S[i].w];
   if(typeof window.find_id!=='function'||!c.length){toast('משהו לא עבד. כתבו לנו בוואטסאפ ונשמח להזמין בשבילכם.');return}
   c.forEach(function(x,j){var key='item_id_'+x.id+(j===0?'=>אריזת מתנה‖'+w[0]:''),row=$$('div#main_cart table tr').filter(function(r){return r.getAttribute('data-id')===key})[0],q=row?(+($('.quantity',row)||{}).textContent||0)+1:1;
    window.find_id(key,P[x.id][0],String(P[x.id][1]),im(x.id),q,1,j===0?'<div>אריזת מתנה: '+w[0]+'</div>':'')});
   var t=$('#pkT');t.innerHTML='<b>"'+esc(B[i].t)+'" נוסף לעגלה</b><span>'+c.length+' פריטים, '+w[0]+'</span><a href="'+CART+'" class="pk-go">לקופה</a>';t.classList.add('on','big');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on','big')},6000);
   setTimeout(cartCount,300)}
  var tt;function toast(m){var t=$('#pkT');t.textContent=m;t.classList.remove('big');t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2800)}
  render();
 }
}

/* ---------- מצב שבת: סגירה בשבת ובחג (זמני בני ברק, hebcal; 10 דקות לפני הדלקת נרות עד צאת לפי ר"ת) ---------- */
var SHB=[[29939875,29941428],[29949956,29951509],[29960038,29961591],[29970122,29971675],[29980206,29981760],[29990292,29991845],[30000378,30001931],[30010464,30012018],[30020551,30022104],[30030637,30032191],[30040724,30042277],[30050810,30052363],[30060895,30062448],[30070981,30072534],[30081066,30082619],[30091151,30092704],[30101236,30102789],[30111320,30112873],[30121405,30122958],[30131490,30133043],[30138693,30140247],[30141575,30143128],[30147338,30148891],[30151660,30153213],[30161745,30163298],[30171830,30173383],[30181915,30183468],[30191999,30193552],[30202083,30203636],[30210726,30213719],[30222249,30223802],[30232330,30233883],[30242410,30243963],[30252489,30254042],[30262567,30264119],[30272644,30274196],[30282719,30284271],[30292793,30294345],[30302867,30304418],[30312939,30314491],[30323011,30324562],[30333082,30334634],[30343153,30344705],[30353224,30354775],[30363295,30364846],[30373366,30376356],[30383437,30384988],[30386314,30387866],[30393508,30395060],[30403580,30405132],[30413653,30415205],[30423727,30425279],[30433802,30435354],[30443878,30445431],[30453956,30455508],[30464035,30465588],[30474116,30475669],[30484198,30485751],[30494281,30495834],[30504366,30505919],[30514451,30516004],[30524537,30526090],[30534623,30536177],[30544710,30546263],[30554796,30556350],[30564882,30566436],[30574968,30576522],[30585054,30586607],[30595140,30596693],[30605225,30606778],[30615310,30616863],[30625395,30626948],[30635479,30637033],[30645564,30647117],[30649886,30651439],[30655649,30657202],[30658530,30660084],[30665734,30667287],[30675819,30677372],[30685904,30687457],[30695989,30697542],[30706074,30707627],[30716158,30717711],[30721921,30723474],[30726242,30727795],[30736326,30737879],[30746408,30747961],[30756490,30758043],[30766570,30768123],[30776650,30778202],[30786728,30788280],[30796804,30798356],[30806880,30808432],[30816954,30818506],[30827028,30828579],[30837101,30838652],[30847173,30848724],[30857244,30858795],[30867315,30868866],[30877386,30878937],[30884579,30889008],[30897527,30899078],[30904721,30906272],[30907598,30909149],[30914792,30916343],[30917670,30919221],[30927742,30929293],[30937814,30939366],[30947888,30949440],[30957963,30959515],[30968039,30969591],[30978116,30979669],[30988195,30989748],[30998276,30999828],[31008357,31009910],[31018440,31019993],[31028525,31030078],[31038610,31040163],[31048696,31050249],[31058782,31060335],[31068869,31070422],[31078955,31080508],[31089041,31090595],[31099127,31100681],[31109213,31110767],[31119299,31120852],[31129384,31130937],[31139469,31141022],[31149554,31151107],[31159639,31161192],[31168283,31171277],[31179808,31181361],[31189893,31191446],[31199978,31201531],[31210063,31211616],[31220148,31221701],[31230233,31233227],[31240317,31241871],[31250402,31251955],[31260485,31262038],[31270568,31272121],[31280650,31282202],[31290730,31292283],[31300810,31302362],[31310888,31312440],[31320965,31322517],[31331041,31332593],[31341116,31342667],[31351189,31352741],[31361262,31362813],[31371334,31372885],[31381406,31382957],[31391477,31393028],[31394354,31397344],[31401547,31403099],[31407302,31408853],[31411618,31413169],[31414495,31416047],[31421689,31423240],[31424566,31426117],[31431760,31433311],[31441831,31443382],[31451903,31453454],[31461976,31463527],[31472049,31473601],[31482124,31483676],[31492200,31493752],[31502277,31503829],[31512355,31513908],[31522435,31523988],[31532517,31534070],[31542600,31544153],[31552684,31554237],[31562769,31564322],[31572855,31574408],[31582941,31584494],[31593027,31594581],[31603114,31604667],[31613200,31614754],[31623286,31624840],[31633372,31634926],[31643458,31645011],[31653543,31655096],[31663628,31665181],[31673713,31675266],[31683798,31685351],[31693883,31695436],[31703967,31705521],[31711171,31712724],[31714052,31715605],[31719815,31721368],[31724137,31725690],[31734222,31735775],[31744307,31745860],[31754392,31755945],[31764477,31766030],[31774561,31776114],[31783204,31786198],[31794728,31796280],[31804810,31806362],[31814890,31816443],[31824970,31826522],[31835049,31836601],[31845126,31846678],[31855202,31856754],[31865277,31866828],[31875350,31876902],[31885423,31886975],[31895495,31897047],[31905567,31907118],[31915638,31917189],[31925709,31927260],[31935780,31937331],[31945850,31948840],[31955921,31957473],[31958799,31960350],[31965993,31967544],[31976064,31977616],[31986137,31987688],[31996210,31997762],[32006285,32007837],[32016360,32017912],[32026437,32027989],[32036516,32038068],[32046595,32048148],[32056677,32058229],[32066759,32068312],[32076843,32078396],[32086928,32088481],[32097014,32098567],[32107100,32108653],[32117186,32118740],[32127273,32128826],[32137359,32138913],[32147445,32148999],[32157531,32159084],[32167617,32169170],[32177702,32179255],[32187787,32189340],[32197872,32199425],[32207957,32209510],[32218042,32219595],[32222364,32223917],[32228126,32229680],[32231008,32232561],[32238211,32239765],[32248296,32249849],[32258381,32259934],[32268466,32270019],[32278551,32280104],[32288636,32290189],[32294398,32295952],[32298720,32300273],[32308804,32310357],[32318887,32320440],[32328969,32330522],[32339050,32340603],[32349130,32350683],[32359209,32360761],[32369286,32370838],[32379363,32380914],[32389438,32390989],[32399512,32401063],[32409585,32411136],[32419657,32421208],[32429729,32431280],[32439800,32441351],[32449871,32451422],[32457064,32461493],[32470012,32471563],[32477206,32478757],[32480083,32481634],[32487277,32488828],[32490154,32491705],[32500226,32501777],[32510298,32511850],[32520371,32521923],[32530446,32531997],[32540521,32542073],[32550598,32552150],[32560676,32562228],[32570755,32572308],[32580836,32582389],[32590919,32592472],[32601002,32602555]];
/* ---------- home campaign banner: changes by itself by date (Israel time) ----------
   PROMO: a sale / new stock banner wins over the calendar while its dates are on.
   example: {f:'2027-02-01',t:'2027-02-10',k:'מלאי חדש',h:'חדש בחנות.',em:'...',p:'...',btn:'...',id:422574,num:'חדש',sm:'...',bl:'...'}
   test any day: /?banner=2027-03-10 */
var PROMO=[];
var HAN=['2026-12-04','2027-12-24','2028-12-12','2029-12-01','2030-12-20'];
var ORD=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שביעי','שמיני'];
var HTXT=[
 ['חנוכה.','באור מלא.','מגשים לחנוכייה, סביבונים מכסף, סדרי הדלקה ומתנות קטנות לכל ערב.'],
 ['נר שני.','האור מתחזק.','מתנה קטנה לכל ערב: סביבונים, חנוכיות ומארזי שוקולד לכל המשפחה.'],
 ['נר שלישי.','מתנה לכל ערב.','מתנות קטנות לילדים, למורות ולמארחים, באריזת מתנה ועם כרטיס ברכה.'],
 ['נר רביעי.','חצי חג, אור שלם.','מגיעים להדלקה אצל המשפחה? מגש לחנוכייה או מארז מתוק ייפתחו יפה על השולחן.'],
 ['נר חמישי.','תודה לצוות.','מתנה מעוצבת לגננת, למורה ולצוות, בקופסת יוקרה עם כרטיס ברכה בנוסח שלכם.'],
 ['נר שישי.','עוד יש זמן.','מארזים מוכנים לכל תקציב. בוחרים, ואנחנו מרכיבים ואורזים.',0,1],
 ['נר שביעי.','כמעט בסוף החג.','מחר הנר האחרון. מתנה למארחים, לסבא ולסבתא או לצוות, באריזת מתנה עם כרטיס ברכה.'],
 ['נר שמיני.','האור הכי גדול.','הערב האחרון של החג, והחנות נסגרת לקראת שבת. זה הזמן להזמין.'],
 ['זאת חנוכה.','תודה על חג מאיר.','החג הסתיים, והמארזים שלנו כאן לכל שמחה שבדרך.',0,1]];
var CAMP=[
 {f:'2026-12-13',t:'2027-01-09',k:'חורף בבית',h:'חורף.',em:'חם בבית.',p:'שמיכות, מפיצי ריח ומפות לשולחן שישי ארוך. מתנה שנשארת בבית כל העונה.',btn:'למתנות החורף',id:422551,rt:'מתנות לחורף'},
 {f:'2027-01-10',t:'2027-01-23',cd:'2027-01-23',w:'לט״ו בשבט',hp:'ט״ו בשבט שמח',k:'ט״ו בשבט תשפ״ז',h:'ט״ו בשבט.',em:'מגש שכולו פרי.',p:'מגשי פירות מעוצבים ומארזי כיבוד, למשפחה, לצוות ולמורים.',btn:'למתנות ט״ו בשבט',id:422527,bl:'ט״ו בשבט'},
 {f:'2027-01-24',t:'2027-02-20',k:'מתנות מעוצבות',h:'שמחה בדרך?',em:'המתנה עלינו.',p:'מארזים שמעוצבים אצלנו בחנות, לאירוסין, לחתונה, לבר מצווה ולהולדת בן או בת.',btn:'למתנות המעוצבות',id:422536,rt:'מארזים מעוצבים'},
 {f:'2027-02-21',t:'2027-03-24',cd:'2027-03-23',w:'לפורים',hp:'פורים שמח',k:'פורים תשפ״ז',h:'פורים.',em:'משלוח מנות שזוכרים.',p:'משלוחי מנות מעוצבים למשפחה, לחברים ולעובדים. מי שמזמין מוקדם בוחר מכל המבחר.',btn:'למשלוחי המנות',id:423376,bl:'פורים'},
 {f:'2027-03-25',t:'2027-04-28',cd:'2027-04-21',w:'לליל הסדר',hp:'חג שמח',k:'פסח תשפ״ז',h:'פסח.',em:'שולחן סדר מלא אור.',p:'צלחות סדר, מפות, כוסות קריסטל ומתנות למארחים. הכל לשולחן החג.',btn:'למתנות פסח',id:422526,bl:'ליל הסדר'},
 {f:'2027-04-29',t:'2027-05-27',k:'מתנות מעוצבות',h:'שמחה בדרך?',em:'המתנה עלינו.',p:'מארזים שמעוצבים אצלנו בחנות, לאירוסין, לחתונה, לבר מצווה ולהולדת בן או בת.',btn:'למתנות המעוצבות',id:422536,rt:'מארזים מעוצבים'},
 {f:'2027-05-28',t:'2027-06-11',cd:'2027-06-10',w:'לשבועות',hp:'חג שמח',k:'שבועות תשפ״ז',h:'שבועות.',em:'חג לבן ומתוק.',p:'מגשי עוגות, כלי הגשה ומפות לבנות לשולחן החג.',btn:'למתנות שבועות',id:422525,bl:'ערב החג'},
 {f:'2027-06-12',t:'2027-08-14',k:'לתינוק וליולדת',h:'נולד תינוק?',em:'מתנה שנפתחת יפה.',p:'מארזי לידה, דובונים, שמיכות ובגדים קטנים, באריזת מתנה עם כרטיס ברכה.',btn:'לעולם התינוק',id:423383,rt:'מתנות לתינוק'},
 {f:'2027-08-15',t:'2027-10-03',cd:'2027-10-01',w:'לראש השנה',hp:'שנה טובה',k:'ראש השנה תשפ״ח',h:'שנה טובה.',em:'מתוקה מההתחלה.',p:'מארזי חג למשפחה, ללקוחות ולעובדים, עם כרטיס ברכה בנוסח שלכם. הזמנות גדולות גם בוואטסאפ.',btn:'למתנות ראש השנה',id:422529,bl:'ערב החג'},
 {f:'2027-10-04',t:'2027-10-23',cd:'2027-10-15',w:'לסוכות',hp:'חג שמח',k:'סוכות תשפ״ח',h:'סוכות.',em:'אירוח בסוכה.',p:'כלי הגשה, מגשים ומתנות למארחים לכל ימי החג.',btn:'למתנות סוכות',id:422547,bl:'ערב החג'},
 {f:'2027-10-24',t:'2027-11-30',k:'חורף בבית',h:'חורף.',em:'חם בבית.',p:'שמיכות, מפיצי ריח ומפות לשולחן שישי ארוך. מתנה שנשארת בבית כל העונה.',btn:'למתנות החורף',id:422551,rt:'מתנות לחורף'}];
var EVER={k:'מתנות מעוצבות',h:'שמחה בדרך?',em:'המתנה עלינו.',p:'מארזים שמעוצבים אצלנו בחנות, לאירוסין, לחתונה, לבר מצווה ולהולדת בן או בת.',btn:'למתנות המעוצבות',id:422536,rt:'מארזים מעוצבים'};
function heYear(y){return ['','תשפ״ז','תשפ״ח','תשפ״ט','תש״צ','תשצ״א'][y-2025]||''}
var MO={snow:'M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20M24 10l-4-4M24 10l4-4M24 38l-4 4M24 38l4 4M10 12l-5 1M10 12l-1-5M38 36l5-1M38 36l1 5',
 leaf:'M24 44V18M24 32c-9 0-15-6-15-17 9 0 15 6 15 17zM24 24c7 0 13-6 13-15-8 0-13 6-13 15z',
 bow:'M8 20h32v22H8zM5 14h38v6H5zM24 14v28M24 14c-4-8-13-9-13-3s9 3 13 3zM24 14c4-8 13-9 13-3s-9 3-13 3z',
 mask:'M5 16c7-5 31-5 38 0 0 12-7 20-19 20S5 28 5 16zM13 22c2-3 7-3 9 0M26 22c2-3 7-3 9 0M19 30c3 2 7 2 10 0M43 16l3-8',
 cup:'M13 6h22c0 11-5 17-11 17S13 17 13 6zM24 23v13M16 42h16M18 36h12M13 11h22',
 wheat:'M24 44V6M24 14c-5-1-7-6-7-6s5 0 7 4M24 14c5-1 7-6 7-6s-5 0-7 4M24 22c-5-1-7-6-7-6s5 0 7 4M24 22c5-1 7-6 7-6s-5 0-7 4M24 30c-5-1-7-6-7-6s5 0 7 4M24 30c5-1 7-6 7-6s-5 0-7 4',
 heart:'M24 41S7 31 7 18a8.5 8.5 0 0 1 17-2 8.5 8.5 0 0 1 17 2c0 13-17 23-17 23z',
 pom:'M24 14c-10 0-17 8-17 16s7 14 17 14 17-6 17-14-7-16-17-16zM18 14l2-7 4 4 4-4 2 7M17 30c0-4 3-7 7-7',
 palm:'M24 45V5M24 12c-6 4-8 10-8 17M24 12c6 4 8 10 8 17M24 21c-4 4-5 8-5 13M24 21c4 4 5 8 5 13',
 candle:'M20 20h8v24h-8zM24 6c3 4 3 8 0 10-3-2-3-6 0-10zM14 44h20'};
var TH={han:{l:'night',im:'dh-holidays',bg:'#12182B',fg:'#fff',ac:'#E8C77E',bt:'#E8C77E',bf:'#12182B',mo:'candle'},
 winter:{l:'photo',im:'13',bg:'#1C2836',fg:'#fff',ac:'#B9D0E6',bt:'#fff',bf:'#1C2836',mo:'snow'},
 tu:{l:'light',im:'dh-kitchen',bg:'#EEF0E1',fg:'#27311A',ac:'#5E7A2E',bt:'#27311A',bf:'#fff',mo:'leaf'},
 designed:{l:'photo',im:'25',bg:'#231F20',fg:'#fff',ac:'#D8BD86',bt:'#D8BD86',bf:'#231F20',mo:'bow'},
 purim:{l:'fest',im:'dh-catering',bg:'#3A2150',fg:'#fff',ac:'#F0C36A',bt:'#F0C36A',bf:'#3A2150',mo:'mask'},
 pesach:{l:'photo',im:'05',bg:'#46141F',fg:'#fff',ac:'#E7C98B',bt:'#fff',bf:'#46141F',mo:'cup'},
 shavuot:{l:'light',im:'21',bg:'#F7F4EA',fg:'#2B2A22',ac:'#9C7B3C',bt:'#2B2A22',bf:'#fff',mo:'wheat'},
 baby:{l:'light',im:'37',bg:'#F6E8E3',fg:'#3B2A2A',ac:'#B4705F',bt:'#3B2A2A',bf:'#fff',mo:'heart'},
 rh:{l:'fest',im:'14',bg:'#681A22',fg:'#fff',ac:'#E9C27A',bt:'#E9C27A',bf:'#681A22',mo:'pom'},
 sukkot:{l:'fest',im:'03',bg:'#26342A',fg:'#fff',ac:'#D9C27A',bt:'#D9C27A',bf:'#26342A',mo:'palm'}};
var IDTH={422528:'han',422551:'winter',422527:'tu',422536:'designed',423376:'purim',422526:'pesach',422525:'shavuot',423383:'baby',422529:'rh',422547:'sukkot'};
function moSvg(k,w){return '<svg viewBox="0 0 48 48" width="'+w+'" height="'+w+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+MO[k]+'"/></svg>'}
function menorah(n,ac){var X=[280,250,220,190,110,80,50,20],o='<svg viewBox="0 0 300 160" aria-hidden="true">';
 o+='<path d="M14 118h272M150 118v26M118 146h64" stroke="'+ac+'" stroke-width="5" stroke-linecap="round"/>';
 X.forEach(function(x,i){o+='<rect x="'+(x-6)+'" y="66" width="12" height="50" rx="2" fill="'+ac+'" opacity="'+(i<n?1:.35)+'"/>';
  if(i<n)o+='<circle cx="'+x+'" cy="52" r="15" fill="#FFC85A" opacity=".22"/><path d="M'+x+' 40c7 8 7 15 0 18-7-3-7-10 0-18z" fill="#FFD27A"/>'});
 o+='<rect x="144" y="40" width="12" height="76" rx="2" fill="'+ac+'"/>';
 if(n)o+='<circle cx="150" cy="26" r="15" fill="#FFC85A" opacity=".22"/><path d="M150 14c7 8 7 15 0 18-7-3-7-10 0-18z" fill="#FFD27A"/>';
 return o+'</svg>'}
function camp(){
 var box=$('.sg8 .camp');if(!box)return;
 var q=(location.search.match(/[?&]banner=(\d{4}-\d\d-\d\d)/)||[])[1],
  n=q?new Date(q+'T12:00:00'):new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jerusalem'})),
  p2=function(x){return (x<10?'0':'')+x},key=n.getFullYear()+'-'+p2(n.getMonth()+1)+'-'+p2(n.getDate()),
  dd=function(a,b){return Math.round((Date.parse(b+'T12:00:00Z')-Date.parse(a+'T12:00:00Z'))/864e5)},
  DY=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],
  when=function(s){var d=new Date(s+'T12:00:00Z');return (d.getUTCDay()===6?'שבת':'יום '+DY[d.getUTCDay()])+' '+d.getUTCDate()+'.'+(d.getUTCMonth()+1)},
  c=null,i;
 for(i=0;i<PROMO.length;i++)if(key>=PROMO[i].f&&key<=PROMO[i].t){c=PROMO[i];break}
 if(!c)for(i=0;i<HAN.length;i++){var s=HAN[i],x=dd(s,key);
  if(x>=0&&x<=8){var t=HTXT[x],yr=heYear(+s.slice(0,4));
   c={k:'חנוכה '+yr,h:t[0],em:t[1],p:t[2],btn:t[4]?'למארזים המוכנים':'לכל מתנות חנוכה',id:t[3]||422528,href:t[4]?'/?packs=1':0,lbl:'חנוכה '+yr,rt:'מתנות לחנוכה',rid:422528,rk:'בחג',th:'han',han:x<8?x+1:8,
    num:x<8?String(x+1):'8',sm:x<8?'נר '+ORD[x]+' הערב':'היום האחרון של החג',bl:x<6?'עוד '+(7-x)+' ערבים של חג':x===6?'עוד ערב אחד של חג':(x===7?'הערב האחרון של החג':'חנוכה שמח'),br:String(+s.slice(0,4)+3761)};break}
  if(x<0&&x>=-23){c={k:'חנוכה '+heYear(+s.slice(0,4)),h:'חנוכה.',em:'באור מלא.',p:HTXT[0][2],btn:'לכל מתנות חנוכה',id:422528,cd:s,w:'לחנוכה',hp:'חנוכה שמח',bl:'נר ראשון',th:'han'};break}}
 if(!c)for(i=0;i<CAMP.length;i++)if(key>=CAMP[i].f&&key<=CAMP[i].t){c=CAMP[i];break}
 c=c||EVER;
 if(!c.num){if(c.cd){var d=dd(key,c.cd);c.num=d>1?String(d):(d===1?'מחר':'היום');c.sm=d>1?'ימים '+c.w:(d===1?c.w.slice(1):c.hp);c.bl=c.bl+' · '+when(c.cd);c.lbl=c.lbl||c.k}
  else{c.num='172';c.sm='מארזים מוכנים לבחירה';c.bl='מארז לכל תקציב';c.lbl=c.lbl||'מארזים מוכנים'}}
 if(!c.rt&&c.w)c.rt='מתנות '+(c.w==='לליל הסדר'?'לפסח':c.w);var href=c.href||'/'+c.id;box.setAttribute('href',href);
 var A=$('.a',box),B=$('.b',box),T=TH[c.th||IDTH[c.id]]||TH.designed;
 box.setAttribute('data-l',T.l);
 ['bg','fg','ac','bt','bf'].forEach(function(k){box.style.setProperty('--c'+k,T[k])});
 box.style.setProperty('--cim','url('+IMG+T.im+'.webp)');
 $('small',A).textContent=c.k;$('h1',A).innerHTML=esc(c.h)+'<em>'+esc(c.em)+'</em>';$('p',A).textContent=c.p;
 $('.wbtn',A).firstChild.nodeValue=c.btn+' ';
 var mo=$('.mo',A);if(!mo){mo=document.createElement('span');mo.className='mo';A.appendChild(mo)}mo.innerHTML=moSvg(T.mo,220);
 var chip='<div class="chip"><b>'+esc(c.num)+'</b><span>'+esc(c.sm)+'</span>'+(c.bl?'<em>'+esc(c.bl)+'</em>':'')+'</div>';
 if(T.l==='night')B.innerHTML='<div class="lbl">'+moSvg('candle',30)+'<span>'+esc(c.lbl||c.k)+'</span></div><div class="mn">'+menorah(c.han||0,T.ac)+'</div>'+chip;
 else if(T.l==='photo')B.innerHTML='<div class="ph"></div>'+chip;
 else if(T.l==='light')B.innerHTML='<div class="arch"></div>'+chip;
 else B.innerHTML='<div class="circ"></div><div class="ic2">'+moSvg(T.mo,40)+'</div>'+chip;
 var rid=c.rid||c.id,rs=$('#rH')&&$('#rH').closest('section');
 if(rs){var h2=$('h2',rs),ic=$('.ic',h2);h2.innerHTML=(ic?ic.outerHTML:'')+esc(c.rt||c.btn.replace(/^ל/,''));$('.k',rs).textContent=c.rk||(c.cd?'לפני החג':'עכשיו בחנות');$('.all',rs).setAttribute('href','/'+rid)}
 rail('rH',rid,[c.rt?c.rt.replace(/^מתנות ל/,''):c.h.replace(/[.?]$/,'')],c.k);
}

function shabbat(){
 if(/bot|crawl|spider|slurp|mediapartners|lighthouse|facebookexternalhit|bingpreview/i.test(navigator.userAgent||''))return;
 var test=/[?&]shabbat_test=1/.test(location.search),warn=/[?&]shabbat_test=2/.test(location.search);
 var hm=function(m){return new Date(m*6e4).toLocaleTimeString('he-IL',{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit'})};
 var wd=function(m){return new Date(m*6e4).toLocaleDateString('en-US',{timeZone:'Asia/Jerusalem',weekday:'short'})};
 function check(){
  var now=Date.now()/6e4,cur=null,next=null;
  for(var i=0;i<SHB.length;i++){if(now>=SHB[i][0]&&now<SHB[i][1]){cur=SHB[i];break}if(SHB[i][0]>now){next=SHB[i];break}}
  if(!cur&&!next&&SHB.length&&now>SHB[SHB.length-1][1]){var j=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jerusalem'})),d=j.getDay(),h=j.getHours();if((d===5&&h>=15)||(d===6&&h<20))cur=[now,now+60]}
  if(test)cur=[now-60,now+1500];
  if(warn){cur=null;next=[now+180,now+1600]}
  var ov=$('#sg8Shb'),bar=$('#sg8ShbBar');
  if(cur){
   var txt=wd(cur[1])==='Sat'?'במוצאי שבת':'במוצאי החג';
   if(!ov){ov=document.createElement('div');ov.id='sg8Shb';ov.className='sg8';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','sg8ShbH');document.body.appendChild(ov)}
   ov.innerHTML='<div class="shb"><img src="'+IMG+'logo-mark-light.svg" alt="שיר מתנות"><svg class="cn" viewBox="0 0 64 64" aria-hidden="true"><path d="M22 58V30h8v28M34 58V30h8v28" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M26 22c-3-4 0-8 0-12 3 3 5 7 0 12ZM38 22c-3-4 0-8 0-12 3 3 5 7 0 12Z" fill="currentColor"/><path d="M14 58h36" stroke="currentColor" stroke-width="2.5"/></svg><span class="gr">'+(txt==='במוצאי שבת'?'שבת שלום':'חג שמח')+'</span><h2 id="sg8ShbH">האתר סגור<br>'+(txt==='במוצאי שבת'?'בשבת':'בחג')+'</h2><p>נחזור לפעול '+txt+'<br>בשעה <b>'+hm(cur[1])+'</b></p><small>שיר מתנות · מרדכי אנילביץ 8, בני ברק</small></div>';
   H.classList.add('sg8-shb');if(bar)bar.remove();
  }else{
   if(ov){ov.remove();H.classList.remove('sg8-shb')}
   if(next&&next[0]-now<360){
    if(!bar){bar=document.createElement('div');bar.id='sg8ShbBar';bar.className='sg8';document.body.insertBefore(bar,document.body.firstChild)}
    bar.innerHTML='<p class="shbar">'+(wd(next[0])==='Fri'?'לכבוד שבת':'לכבוד החג')+', האתר ייסגר היום בשעה '+hm(next[0])+'. הזמנות שיגיעו עד אז יטופלו כרגיל.</p>';
   }else if(bar)bar.remove();
  }
 }
 check();setInterval(check,60000);
}

/* Google reviews: real rating and two real reviews from the Maps profile (checked 14.12.26) */
var GMAP='https://maps.google.com/?cid=16129955443527364068',STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
function stars(){return '<span class="st" aria-hidden="true">'+STAR+STAR+STAR+STAR+STAR+'</span>'}
function reviews(){var v=$('#visit');if(!v)return;var s=document.createElement('section');s.className='sec rv';
 s.innerHTML='<div class="sh"><div><span class="k">מה הלקוחות כותבים</span><h2>4.8 כוכבים בגוגל, מ-43 לקוחות</h2></div><a class="all" href="'+GMAP+'" target="_blank" rel="noopener">לכל הביקורות</a></div>'
  +'<div class="rvg"><div class="rvs">'+stars()+'<b>4.8</b><span>43 ביקורות בגוגל</span></div>'
  +'<blockquote>'+stars()+'<p>עסק ותיק ומדהים עם מבחר עצום של מתנות לבית, לגבר, לאישה ולילדים. אריזה ברמה הכי גבוהה בארץ!!! שירות מושלם ומחירים מעולים. מומלץ בחום!</p><cite>רועי י., בגוגל</cite></blockquote>'
  +'<blockquote>'+stars()+'<p>כל מה שבדמיון קיים שם במציאות, עם ייעוץ מקצועי… אריזה מהמתקדמים במזרח התיכון.</p><cite>עליזה כ., בגוגל</cite></blockquote></div>';
 v.parentNode.insertBefore(s,v)}

function go(){
 var b=document.body.className,active=null,isCat=/layout_category|search_results/.test(b),isItem=/layout_item\b/.test(b),isOrder=/layout_order/.test(b);
 if(isCat)active=category();
 else if(isItem)active=item();
 header(active);footer();newsletter();
 if(/layout_homepage/.test(b)){if(/[?&]packs=/.test(location.search))packs();else{home();reviews()}}
 else if(isOrder)order();
 else if(!isCat&&!isItem){
  if(/layout_contact/.test(b))contact();else if(/layout_page/.test(b))page();
  var m=$('#main');if(m){var s=document.createElement('div');s.className='sg8 sg8-after';s.innerHTML='<div class="w">'+svcBlock()+'</div>';m.appendChild(s)}}
 var wa=document.createElement('div');wa.className='sg8';wa.innerHTML='<a class="wa" href="https://wa.me/97235700922" aria-label="וואטסאפ">'+WA+'</a>';document.body.appendChild(wa);
 document.addEventListener('click',goCart,true);document.addEventListener('click',onAdd,true);
 cartCount();setInterval(cartCount,1500);var tcE=$('.total_all_items');if(tcE&&window.MutationObserver)new MutationObserver(cartCount).observe(tcE,{childList:true,characterData:true,subtree:true});
 H.classList.remove('sg8-wait');
}
if(document.body)shabbat();else document.addEventListener('DOMContentLoaded',shabbat);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
