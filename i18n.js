(function(){
  const dict={
    "Главная":"Home",
    "Рынки":"Markets",
    "Торговля":"Trade",
    "Фьючерсы":"Futures",
    "Активы":"Assets",
    "Спот":"Spot",
    "Инструменты":"Tools",
    "Твоя доля":"Your share",
    "Безопасность":"Safety",
    "Начать торговать":"Start trading",
    "Смотреть инструменты":"See the tools",
    "Настройки":"Settings",
    "Подключить кошелёк":"Connect wallet",
    "Открыть":"Open",
    "Закрыть":"Close",
    "Закрыть всё":"Close all",
    "Купить":"Buy",
    "Продать":"Sell",
    "Отмена":"Cancel",
    "Подтвердить":"Confirm",
    "Сохранить":"Save",
    "Понятно":"Got it",
    "Назад":"Back",
    "Дальше":"Next",
    "Копировать":"Copy",
    "Поделиться":"Share",
    "Пополнить":"Deposit",
    "Вывести":"Withdraw",
    "Перевод":"Transfer",
    "История":"History",
    "Позиции":"Positions",
    "Ордера":"Orders",
    "График":"Chart",
    "Стакан":"Book",
    "Сделки":"Trades",
    "Информация":"Info",
    "Лента":"Feed",
    "Скальпинг":"Scalping",
    "Арбитраж":"Arbitrage",
    "Все":"All",
    "Крипто":"Crypto",
    "Традфи":"TradFi",
    "В тренде":"Trending",
    "Избранное":"Favorites",
    "Растут":"Gainers",
    "Падают":"Losers",
    "Популярные":"Popular",
    "Новые":"New",
    "Акции":"Stocks",
    "Свечи":"Candles",
    "Изумруд":"Emerald",
    "Индикаторы":"Indicators",
    "Глубина":"Depth",
    "Глуб":"Depth",
    "Ликвидации":"Liquidations",
    "Ликв":"Liq",
    "Пара":"Pair",
    "Цена":"Price",
    "Сторона":"Side",
    "Размер":"Size",
    "Время":"Time",
    "Тип":"Type",
    "Монета":"Coin",
    "Комиссия":"Fee",
    "Маржа":"Margin",
    "Ликвидация":"Liquidation",
    "Доступно":"Available",
    "Сумма":"Amount",
    "Кросс":"Cross",
    "Изолированная":"Isolated",
    "Кредитное плечо":"Leverage",
    "Проскальзывание":"Slippage",
    "Тейк-профит":"Take profit",
    "Стоп-лосс":"Stop loss",
    "Подтверждение сделки":"Trade confirmation",
    "Спрашивать перед ордером. Если нажали «Больше не спрашивать» — верните здесь.":"Ask before each order. If you chose “Don’t ask again”, turn it back on here.",
    "Ключ на этом устройстве":"Key on this device",
    "Хранить зашифрованный ключ для сделок 7 дней. Выключите — и после закрытия вкладки вход придётся подписать заново.":"Keep the encrypted trading key for 7 days. Turn this off and you will sign again after the tab closes.",
    "Звук сделок":"Trade sound",
    "Короткий сигнал, когда ордер исполнился.":"A short sound when an order fills.",
    "Риск ADL":"ADL risk",
    "Предупреждение, если позицию могут закрыть по автоделевериджу.":"Warn if a position can be closed by auto-deleveraging.",
    "Тема":"Theme",
    "Тёмная":"Dark",
    "Светлая":"Light",
    "Амбассадоры":"Ambassadors",
    "Ник на карточке PnL":"Name on the PnL card",
    "Фото на карточке":"Photo on the card",
    "Сохранить ник":"Save name",
    "База":"Database",
    "Удалить ключ для сделок с устройства":"Remove the trading key from this device",
    "Открытые ордера":"Open orders",
    "История позиций":"Position history",
    "История ордеров":"Order history",
    "История фандинга":"Funding history",
    "История сделок":"Trade history",
    "История счёта":"Account history",
    "Доход Totum":"Totum revenue",
    "Все пары":"All pairs",
    "Текущая пара":"This pair",
    "Подтверждение ордера":"Confirm order",
    "Больше не спрашивать":"Don’t ask again",
    "Стоимость ордера":"Order value",
    "Комиссия за вход":"Entry fee",
    "Комиссия Hyperliquid":"Hyperliquid fee",
    "Стоимость":"Value",
    "Цена входа":"Entry price",
    "Маркир. цена":"Mark price",
    "Маркировочная цена":"Mark price",
    "Марк":"Mark",
    "Индекс":"Index",
    "Объём":"Volume",
    "Фандинг":"Funding",
    "Действия":"Actions",
    "Спот-баланс":"Spot balance",
    "Счёт":"Account",
    "Подключите кошелёк":"Connect a wallet",
    "Фьючерсный счёт":"Futures account",
    "Всего активов":"Total assets",
    "Маржа в позициях":"Margin in positions",
    "Нереализованный PnL":"Unrealized PnL",
    "Спот USDC":"Spot USDC",
    "Детали активов":"Asset details",
    "Поделиться PnL":"Share PnL",
    "Процент":"Percent",
    "Сумма в USDC":"Amount in USDC",
    "Цены":"Prices",
    "Скачать PNG":"Download PNG",
    "Открытые":"Open",
    "Закрытые":"Closed",
    "Какой позицией поделиться":"Which position to share",
    "Откуда":"From",
    "Куда":"To",
    "Перевести":"Transfer",
    "Фьючерсы ⇄ Спот":"Futures ⇄ Spot",
    "Перевод USDC":"USDC transfer",
    "Реферальная программа":"Referral program",
    "Включить код":"Enable code",
    "Подпись кода":"Sign the code",
    "Подписать":"Sign",
    "Забрать":"Claim",
    "Пополнить USDC":"Deposit USDC",
    "Вывести USDC":"Withdraw USDC",
    "К сетям":"Networks",
    "Токен":"Token",
    "Сеть":"Network",
    "Из кошелька":"From wallet",
    "С биржи":"From an exchange",
    "Сменить кошелёк":"Switch wallet",
    "Показать адрес":"Show address",
    "Скопировать сумму":"Copy amount",
    "Скопировать ссылку":"Copy link",
    "Открыть в кошельке":"Open in wallet",
    "На этот кошелёк":"To this wallet",
    "На другой адрес":"To another address",
    "Кошелёк подключён":"Wallet connected",
    "Это мой кошелёк":"This is my wallet",
    "Это мой адрес":"This is my address",
    "Изменить":"Change",
    "Подписать в кошельке":"Sign in the wallet",
    "Выберите кошелёк":"Choose a wallet",
    "Обменять":"Swap",
    "В активы":"To assets",
    "Закрыть позицию":"Close position",
    "Выставить ордер":"Place order",
    "Единица ордера":"Order unit",
    "Размер от риска":"Size from risk",
    "Готов потерять":"Willing to lose",
    "Прибыль / риск":"Reward / risk",
    "Доля первого тейка":"First take-profit share",
    "Стоп в плюсе":"Stop in profit",
    "Второй тейк":"Second take-profit",
    "Проверить сделку":"Check the trade",
    "Подтвердить в кошельке":"Confirm in the wallet",
    "Включить":"Turn on",
    "Остановить":"Stop",
    "Позиция":"Position",
    "Фото/видео":"Photo/video",
    "Опубликовать":"Post",
    "Лучшие трейдеры":"Top traders",
    "Обзор рынков":"Market overview",
    "Сейчас на рынке":"Market now",
    "Лидеры роста":"Top gainers",
    "Бессрочный":"Perpetual",
    "Бессрочные":"Perpetuals",
    "Акции и сырьё":"Stocks and commodities",
    "Все рынки":"All markets",
    "Пары":"Pairs",
    "Как начать":"How to start",
    "Подключи кошелёк":"Connect a wallet",
    "Включи торговлю":"Turn trading on",
    "Пополни и торгуй":"Deposit and trade",
    "Низкие комиссии":"Low fees",
    "Рынки сейчас":"Markets now",
    "За 24 часа":"24h change",
    "Объём 24ч":"24h volume",
    "Фандинг в час":"Funding per hour",
    "Загружаем рынки…":"Loading markets…",
    "Открываем рынки…":"Opening markets…",
    "Переподключение…":"Reconnecting…",
    "Условный":"Conditional",
    "Исполнено":"Filled",
    "Всего":"Total",
    "В ордерах":"In orders",
    "Ср. цена покупки":"Average buy",
    "Хедж позиция":"Hedge position",
    "ТП / СЛ":"TP / SL",
    "Обновить":"Refresh",
    "Разделы":"Sections",
    "2–16 символов":"2–16 characters",
    "условия и политику конфиденциальности":"the terms and privacy policy",
    "с объёма сделки.":"of the trade size.",
    "Кошелёк подключён. Подтвердите в нём доступ к сделкам — это один раз, дальше сделки без подписей.":"Wallet connected. Confirm trading access in it once. After that, trades need no signatures.",
    "Продолжая, вы принимаете":"By continuing, you accept",
    "Фьючерсы · спот · акции":"Futures, spot and stocks",
    "Скальпинг, фандинг и арбитраж уже внутри. Деньги остаются на вашем кошельке.":"Scalping, funding and arbitrage are already inside. The money stays in your wallet.",
    "Очки за сделки":"Points for trades",
    "Ордер от 10 USDC":"Order from 10 USDC",
    "Торговля с плечом связана с высоким риском потери средств.":"Leveraged trading can lose money quickly.",
    "Почему это безопасно":"Why this is safe",
    "Одна подпись":"One signature",
    "Ключ только торгует":"The key only trades",
    "Вывод — только кошельком":"Withdrawal is only from the wallet",
    "Твой кошелёк":"Your wallet",
    "хранит деньги":"holds the money",
    "Ключ для сделок":"Trading key",
    "только заявки":"orders only",
    "счёт":"account"
  };
  const origText=new WeakMap();
  const origAttr=new WeakMap();
  function saved(){
    try{return localStorage.getItem("totum.lang")}catch{return null}
  }
  function locked(){
    try{return localStorage.getItem("totum.langLock")==="1"}catch{return false}
  }
  function detect(){
    try{
      const tg=window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initDataUnsafe&&Telegram.WebApp.initDataUnsafe.user;
      const c=tg&&tg.language_code;
      if(c&&String(c).toLowerCase().indexOf("en")===0)return "en";
      if(c)return "ru";
    }catch{}
    const n=(navigator.language||"").toLowerCase();
    return n.indexOf("en")===0?"en":"ru";
  }
  function lang(){
    const s=saved();
    if(locked()&&(s==="en"||s==="ru"))return s;
    const next=detect();
    try{localStorage.setItem("totum.lang",next)}catch{}
    return next;
  }
  function out(src){
    const raw=String(src==null?"":src);
    const trimmed=raw.trim();
    const key=trimmed.replace(/\s+/g," ");
    if(lang()!=="en"||!Object.prototype.hasOwnProperty.call(dict,key))return raw;
    const at=raw.indexOf(trimmed);
    return raw.slice(0,at)+dict[key]+raw.slice(at+trimmed.length);
  }
  function skip(el){
    return !el||el.closest&&el.closest("[data-i18n-skip],script,style,textarea");
  }
  function applyText(node){
    if(!node||node.nodeType!==3)return;
    const p=node.parentElement;
    if(!p||skip(p))return;
    let base=origText.get(node);
    const cur=node.nodeValue;
    if(base==null)origText.set(node,cur),base=cur;
    else{
      const en=out(base);
      if(cur!==base&&cur!==en)origText.set(node,cur),base=cur;
    }
    const want=lang()==="en"?out(base):base;
    if(node.nodeValue!==want)node.nodeValue=want;
  }
  function applyEl(el){
    if(!el||el.nodeType!==1||skip(el))return;
    if(el.tagName==="SCRIPT"||el.tagName==="STYLE")return;
    for(const name of ["placeholder","title","aria-label"]){
      if(!el.hasAttribute(name))continue;
      const cur=el.getAttribute(name);
      let bag=origAttr.get(el);
      if(!bag){bag={};origAttr.set(el,bag)}
      if(!(name in bag))bag[name]=cur;
      else if(cur!==bag[name]&&cur!==out(bag[name]))bag[name]=cur;
      const want=lang()==="en"?out(bag[name]):bag[name];
      if(el.getAttribute(name)!==want)el.setAttribute(name,want);
    }
    for(const c of el.childNodes){
      if(c.nodeType===3)applyText(c);
      else if(c.nodeType===1)applyEl(c);
    }
  }
  function mark(){
    document.querySelectorAll("#setLangSeg [data-lang-set]").forEach(b=>{
      b.classList.toggle("on",b.getAttribute("data-lang-set")===lang());
    });
    const lab=document.getElementById("setLangLabel");
    if(lab)lab.textContent=lang()==="en"?"Language":"Язык";
    document.documentElement.lang=lang()==="en"?"en":"ru";
  }
  function setLang(next){
    if(next!=="en"&&next!=="ru")return;
    try{
      localStorage.setItem("totum.lang",next);
      localStorage.setItem("totum.langLock","1");
    }catch{}
    applyEl(document.body);
    mark();
    window.dispatchEvent(new Event("totum-lang"));
  }
  window.totumLang=lang;
  window.totumSetLang=setLang;
  window.totumT=function(s){
    if(lang()!=="en"||s==null)return s;
    const key=String(s).replace(/\s+/g," ").trim();
    return Object.prototype.hasOwnProperty.call(dict,key)?dict[key]:s;
  };
  function boot(){
    lang();
    applyEl(document.body);
    mark();
    const seg=document.getElementById("setLangSeg");
    if(seg&&!seg.dataset.bound){
      seg.dataset.bound="1";
      seg.addEventListener("click",e=>{
        const b=e.target.closest&&e.target.closest("[data-lang-set]");
        if(b)setLang(b.getAttribute("data-lang-set"));
      });
    }
    if(!window.__totumI18n){
      window.__totumI18n=1;
      new MutationObserver(list=>{
        for(const r of list){
          if(r.type==="characterData")applyText(r.target);
          else r.addedNodes&&r.addedNodes.forEach(n=>{
            if(n.nodeType===3)applyText(n);
            else if(n.nodeType===1)applyEl(n);
          });
        }
      }).observe(document.body,{subtree:true,childList:true,characterData:true});
    }
  }
  if(document.body)boot();
  else document.addEventListener("DOMContentLoaded",boot);
})();
