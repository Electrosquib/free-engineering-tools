/**
 * Restricted plain-text formula -> LaTeX fallback for the expression-driven catalog rows.
 * Supports: = ≈ + − - × · * / ^ _ √ % ( ) , numbers, ASCII identifiers, Greek letters,
 * unicode superscripts/subscripts (² ³ ⁻¹ ₁ ₂), function calls log10 ln log2 log exp sin cos tan
 * asin acos atan atan2 sqrt abs min max round. Anything outside this grammar returns undefined.
 */
const GREEK: Record<string, string> = {
  α: '\\alpha', β: '\\beta', γ: '\\gamma', δ: '\\delta', ε: '\\varepsilon', η: '\\eta', θ: '\\theta',
  κ: '\\kappa', λ: '\\lambda', μ: '\\mu', ν: '\\nu', ξ: '\\xi', π: '\\pi', ρ: '\\rho', σ: '\\sigma',
  τ: '\\tau', φ: '\\phi', ψ: '\\psi', ω: '\\omega', Δ: '\\Delta', Γ: '\\Gamma', Ω: '\\Omega',
  Σ: '\\Sigma', Φ: '\\Phi', Ψ: '\\Psi', Λ: '\\Lambda', Π: '\\Pi',
};
const FUNCS: Record<string, string> = {
  sqrt: '\\sqrt', cbrt: '\\sqrt[3]', log10: '\\log_{10}', log2: '\\log_{2}', log: '\\log', ln: '\\ln',
  exp: '\\exp', sin: '\\sin', cos: '\\cos', tan: '\\tan', asin: '\\arcsin', acos: '\\arccos',
  atan: '\\arctan', atan2: '\\operatorname{atan2}', min: '\\min', max: '\\max', round: '\\operatorname{round}',
};
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻';
const SUB = '₀₁₂₃₄₅₆₇₈₉ₓₙ';

type Tok = { k: 'num' | 'id' | 'op' | 'rel' | 'lp' | 'rp' | 'comma' | 'sup' | 'sub'; v: string };

function tokenize(s: string): Tok[] | undefined {
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i, seenDot = false;
      while (j < s.length) {
        const d = s[j];
        if (/[0-9]/.test(d)) { j++; continue; }
        if (d === ',' && /[0-9]/.test(s[j + 1] ?? '')) { j++; continue; }
        if (d === '.' && !seenDot && /[0-9]/.test(s[j + 1] ?? '')) { seenDot = true; j++; continue; }
        break;
      }
      if (/[eE]/.test(s[j] ?? '') && /[+-]?[0-9]/.test(s.slice(j + 1, j + 3))) {
        j += 1;
        if (/[+-]/.test(s[j])) j++;
        while (/[0-9]/.test(s[j] ?? '')) j++;
      }
      out.push({ k: 'num', v: s.slice(i, j).replaceAll(',', '') });
      i = j; continue;
    }
    if (/[A-Za-z]/.test(c)) {
      let j = i;
      while (j < s.length && /[A-Za-z0-9]/.test(s[j])) j++;
      out.push({ k: 'id', v: s.slice(i, j) }); i = j; continue;
    }
    if (GREEK[c]) { out.push({ k: 'id', v: GREEK[c] }); i++; continue; }
    if (c === '½') { out.push({ k: 'num', v: '(1/2)' }); i++; continue; }
    if ('°'.includes(c)) { out.push({ k: 'id', v: '\\text{°}' }); i++; continue; }
    if (SUP.includes(c)) { let j = i; while (j < s.length && SUP.includes(s[j])) j++; out.push({ k: 'sup', v: s.slice(i, j) }); i = j; continue; }
    if (SUB.includes(c)) { let j = i; while (j < s.length && SUB.includes(s[j])) j++; out.push({ k: 'sub', v: s.slice(i, j) }); i = j; continue; }
    if ('×·*'.includes(c)) { out.push({ k: 'op', v: '×' }); i++; continue; }
    if ('-−'.includes(c)) { out.push({ k: 'op', v: '-' }); i++; continue; }
    if ('+/^_√'.includes(c)) { out.push({ k: 'op', v: c }); i++; continue; }
    if ('=%'.includes(c)) { out.push({ k: 'rel', v: c }); i++; continue; }
    if ('≈'.includes(c)) { out.push({ k: 'rel', v: '≈' }); i++; continue; }
    if ('≤'.includes(c)) { out.push({ k: 'rel', v: '≤' }); i++; continue; }
    if ('≥'.includes(c)) { out.push({ k: 'rel', v: '≥' }); i++; continue; }
    if (c === '(') { out.push({ k: 'lp', v: c }); i++; continue; }
    if (c === ')') { out.push({ k: 'rp', v: c }); i++; continue; }
    if (c === ',') { out.push({ k: 'comma', v: c }); i++; continue; }
    return undefined;
  }
  return out;
}

const supMap: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
const subMap: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₓ': 'x', 'ₙ': 'n' };

export function plainToTex(formula: string): string | undefined {
  const toks = tokenize(formula);
  if (toks === undefined || toks.length === 0) return undefined;
  const T: Tok[] = toks;
  let p = 0;
  let failed = false;
  const peek = () => T[p];
  const eat = (k: Tok['k']) => (T[p]?.k === k ? T[p++] : undefined);

  function script(): string {
    const t = T[p++];
    if (t.k === 'num' || t.k === 'id') return t.v;
    if (t.k === 'op' && t.v === '-') { p++; return `-${script()}`; }
    if (t.k === 'lp') { const e = expr(); if (!eat('rp')) failed = true; return `(${e})`; }
    failed = true; return '';
  }

  function atom(): string {
    const t = T[p];
    if (!t) { failed = true; return ''; }
    if (t.k === 'num') { p++; return t.v; }
    if (t.k === 'lp') { p++; const e = expr(); if (!eat('rp')) failed = true; return `(${e})`; }
    if (t.k === 'op' && t.v === '√') {
      p++;
      const inner = atom();
      return `\\sqrt{${inner.replace(/^\((.*)\)$/, '$1')}}`;
    }
    if (t.k === 'op' && t.v === '-') { p++; return `-${atom()}`; }
    if (t.k === 'id') {
      p++;
      const callable = peek()?.k === 'lp' && (FUNCS[t.v] || t.v === 'abs' || t.v === 'sqrt');
      if (!callable) return FUNCS[t.v] ?? (t.v.length === 1 || t.v.startsWith('\\') ? t.v : `\\text{${t.v}}`);
      if (t.v === 'abs') { p++; const e = expr(); if (!eat('rp')) failed = true; return `\\left|${e}\\right|`; }
      if (t.v === 'sqrt' || t.v === 'cbrt') { p++; const e = expr(); if (!eat('rp')) failed = true; return `${FUNCS[t.v]}{${e}}`; }
      const fn = FUNCS[t.v];
      p++;
      const e = expr();
      if (!eat('rp')) failed = true;
      return `${fn}\\left(${e}\\right)`;
    }
    failed = true; return '';
  }

  function postfix(): string {
    let left = atom();
    for (;;) {
      const t = peek();
      if (t?.k === 'sup') { p++; left += `^{${[...t.v].map(ch => supMap[ch]).join('')}}`; continue; }
      if (t?.k === 'sub') { p++; left += `_{${[...t.v].map(ch => subMap[ch]).join('')}}`; continue; }
      if (t?.k === 'op' && (t.v === '^' || t.v === '_')) { p++; left += `${t.v}{${script()}}`; continue; }
      if (t?.k === 'rel' && t.v === '%') { p++; left += '\\%'; continue; }
      if (t?.k === 'lp') { left += ' ' + atom(); continue; }
      if (t?.k === 'id' && (left.length === 1 || (left.startsWith('\\') && !left.startsWith('\\text')))) { left += ' ' + atom(); continue; }
      return left;
    }
  }

  function mul(): string {
    let left = postfix();
    for (;;) {
      const t = peek();
      if (t?.k === 'op' && t.v === '×') { p++; left += ` \\cdot ${postfix()}`; continue; }
      if (t?.k === 'op' && t.v === '/') {
        p++;
        const right = postfix();
        left = `\\dfrac{${left}}{${right}}`;
        continue;
      }
      return left;
    }
  }

  function expr(): string {
    let left = mul();
    for (;;) {
      const t = peek();
      if (t?.k === 'op' && (t.v === '+' || t.v === '-')) { p++; left += ` ${t.v} ${mul()}`; continue; }
      if (t?.k === 'comma') { p++; left += ', ' + mul(); continue; }
      return left;
    }
  }

  function relation(): string {
    const left = expr();
    const t = peek();
    if (t?.k === 'rel' && t.v !== '%') {
      p++;
      const sign = t.v === '=' ? '=' : t.v === '≈' ? '\\approx' : t.v === '≤' ? '\\le' : '\\ge';
      const right = expr();
      return `${left} ${sign} ${right}`;
    }
    return left;
  }

  const res = relation();
  if (failed || p !== T.length) return undefined;
  return res;
}
