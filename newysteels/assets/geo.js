/* GEO front-end hook: reads language from navigator + optional server header */
(function(){
  try{
    var lang=(navigator.language||'en').toLowerCase();
    var isArabic = lang.startsWith('ar') || ['ae','sa','eg','ma','dz','kw','qa','bh','om','jo','lb','iq','ly','ye','sd','so'].some(c=>lang.endsWith('-'+c));
    var path = location.pathname;
    if(isArabic && !path.startsWith('/ar/')){ location.href='/ar/index.html'; }
  }catch(e){}
})();