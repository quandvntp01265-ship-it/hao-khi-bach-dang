const menuToggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('show'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('show')));
const qr=document.getElementById('qrcode');
if(window.QRCode){
 const current=window.location.href;
 new QRCode(qr,{text:current,width:150,height:150,colorDark:'#202b24',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});
}
