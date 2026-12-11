// Identifiant de connexion d'un prestataire (8 chiffres) :
// 1. chaque lettre du prénom devient son rang dans l'alphabet, réduit à un
//    chiffre (J = 10 -> 1, O = 15 -> 6, H = 8, A = 1, N = 14 -> 5) ;
// 2. on prend le numéro sans son préfixe (07, 05, 01), soit 8 chiffres ;
// 3. on additionne les deux, chiffre par chiffre, sans retenue (le code du
//    prénom se répète).
// Exemple : Johan, 0799410478 -> 16815 + 99410478 -> 05225536.
// Même règle dans frontend_app/lib/prestataire/identifiant.ts.
export function loginId(name: string, phone: string): string {
  const first = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .split(/\s+/)[0]
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
  // Reste de la division par 9 = somme des chiffres, pour les rangs 1 à 26.
  const code = [...first].map((c) => ((c.charCodeAt(0) - 65) % 9) + 1);
  const digits = phone.replace(/\D/g, '').slice(-8);
  return [...digits]
    .map((d, i) => (Number(d) + (code.length ? code[i % code.length] : 0)) % 10)
    .join('');
}

// Numéro comparable quelle que soit sa saisie (espaces, points, +225).
export function phoneKey(phone: string): string {
  return phone.replace(/\D/g, '').slice(-10);
}
