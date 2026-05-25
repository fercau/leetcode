// Given a string s, find the length of the longest 
// substring without duplicate characters.

function lengthOfLongestSubstring(s) {
  let substring = "";
  let max = 0;

  for (let i = 0; i < s.length; i++) {
    const letra = s[i];

    // Si la letra ya existe
    if (substring.includes(letra)) {

      // Busco dónde estaba repetida
      const index = substring.indexOf(letra);

      // Elimino todo hasta esa letra repetida
      substring = substring.slice(index + 1);
    }

    // Agrego la letra actual
    substring += letra;

    // Actualizo el máximo
    if (substring.length > max) {
      max = substring.length;
    }
  }

  return max;
}