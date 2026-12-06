"use strict";
// Modo local: NÃO recolhe, envia, regista, exporta nem guarda dados pessoais.
// A activação futura da API exige integração autenticada de servidor e testes de permissões.
const form = document.getElementById("utl-inscricao");
const status = document.getElementById("form-status");
const printButton = document.getElementById("print-form");
const nifField = form?.elements.namedItem("nif");
const insuranceYes = form?.querySelector('input[name="seguro"][value="sim"]');
const ccField = form?.elements.namedItem("documento_numero");
const subjectsField = form?.elements.namedItem("disciplinas");
function nifValido(s) {
  if (!/^\d{9}$/.test(s)) return false;
  const d = [...s].map(Number);
  let total = 0;
  for (let i = 0; i < 8; i++) total += d[i] * (9 - i);
  const r = 11 - (total % 11);
  return d[8] === (r >= 10 ? 0 : r);
}
function validateCustom() {
  if (nifField) {
    const nif = nifField.value.trim();
    nifField.setCustomValidity(!nif || nifValido(nif) ? '' : 'NIF inválido. Verifique os nove algarismos.');
  }
  if (ccField) {
    const need = !!insuranceYes?.checked;
    ccField.required = need;
    ccField.setCustomValidity(need && !ccField.value.trim() ? 'Para adesão ao seguro, indique o número do documento de identificação.' : '');
  }
  if (subjectsField) {
    const count = subjectsField.value.split(/\r?\n/).map(x => x.trim()).filter(Boolean).length;
    subjectsField.setCustomValidity(count > 4 ? 'Indique no máximo quatro disciplinas.' : '');
  }
}
// Reutilizada também pelo fluxo seguro antes de invocar Firebase App Check.
window.ANAI_VALIDATE_CUSTOM = validateCustom;
nifField?.addEventListener('input', validateCustom);
ccField?.addEventListener('input', validateCustom);
subjectsField?.addEventListener('input', validateCustom);
form?.querySelectorAll('input[name="seguro"]').forEach(el => el.addEventListener('change', validateCustom));
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!window.ANAI_INSCRICOES_ATIVAS) status.textContent = "O envio não está activo. Nenhum dado foi transmitido à ANAI.";
});
printButton?.addEventListener("click", () => {
  form.classList.add('was-validated');
  validateCustom();
  if (!form.reportValidity()) {
    status.textContent = "Preencha ou corrija os campos assinalados antes de imprimir.";
    return;
  }
  status.textContent = "Dados validados localmente. A impressão é preparada no seu navegador; o site não guarda o formulário.";
  window.print();
});
form?.addEventListener("reset", () => {
  form.classList.remove('was-validated');
  nifField?.setCustomValidity('');
  ccField?.setCustomValidity('');
  subjectsField?.setCustomValidity('');
  status.textContent = "Formulário limpo. Não foram transmitidos dados.";
});
