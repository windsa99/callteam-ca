(()=>{
function reveal(){let n=document.getElementById(location.hash.substring(1));if(n?.matches('.rx details')){n.open=true;n.scrollIntoView()}}
addEventListener('hashchange',reveal);reveal();
})();
