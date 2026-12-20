(()=>{
const form=document.getElementById('rx-form'),el=id=>document.getElementById(id);
function update(){
const d=el('rx-total').valueAsNumber,l=el('rx-live').valueAsNumber;
let ok=Number.isInteger(d)&&Number.isInteger(l)&&d>0&&d<=100000000&&l>=0&&l<=d;
let r=l*1000/d;
el('rx-result').textContent=ok?r.toFixed(1)+' per 1,000 dials':'Check your numbers';
el('rx-how').textContent=!ok?'Use whole numbers. Enter 1 to 100 million dials and a count between zero and your total dials.':d<1000?'The study compared accounts with at least 1,000 dials. Treat this as an early reading.':r<47.394588?'Below the middle half. Check direct lines, repeat attempts and job titles first.':r>87.238213?'Above the middle half. Verify how many of those contacts led to qualified meetings.':'Inside the middle half of the historical account rates. Check how many transfers reached a buyer.';
}
form.oninput=update;form.onsubmit=e=>{e.preventDefault();update()};form.onreset=()=>setTimeout(update);update();
function reveal(){let n=document.getElementById(location.hash.substring(1));if(n?.matches('.rx details')){n.open=true;n.scrollIntoView()}}
addEventListener('hashchange',reveal);reveal();
})();
