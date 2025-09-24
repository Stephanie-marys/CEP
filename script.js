const input = document.getElementById('cep');
const btn = document.getElementById('btn');
const result = document.getElementById('result');
const errorEl = document.getElementById('error');


function cleanCep(c){ return c.replace(/\D/g,''); }


function showError(msg){ errorEl.style.display='block'; errorEl.textContent = msg; result.style.display='none'; }
function clearError(){ errorEl.style.display='none'; errorEl.textContent=''; }


async function buscarCep(){
clearError();
const raw = input.value.trim();
const cep = cleanCep(raw);
if(cep.length !== 8){ showError('CEP inválido — deve conter 8 dígitos.'); return; }


btn.disabled = true; btn.textContent = 'Buscando...';
try{
const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
if(!res.ok) throw new Error('Erro na requisição');
const data = await res.json();
if(data.erro){ showError('CEP não encontrado.'); return; }


document.getElementById('r-cep').textContent = data.cep || '';
document.getElementById('r-log').textContent = data.logradouro || '-';
document.getElementById('r-comp').textContent = data.complemento || '-';
document.getElementById('r-bairro').textContent = data.bairro || '-';
document.getElementById('r-local').textContent = data.localidade || '-';
document.getElementById('r-uf').textContent = data.uf || '-';
document.getElementById('r-ibge').textContent = data.ibge || '-';
result.style.display='block';


}catch(err){ showError('Não foi possível consultar o CEP. Tente novamente.'); console.error(err); }
finally{ btn.disabled=false; btn.textContent='Buscar'; }
}


input.addEventListener('keyup', e=>{ if(e.key === 'Enter') buscarCep(); });
btn.addEventListener('click', buscarCep);


input.addEventListener('input', ()=>{
const v = cleanCep(input.value);
if(v.length > 5) input.value = v.slice(0,5) + '-' + v.slice(5,8);
else input.value = v;
});