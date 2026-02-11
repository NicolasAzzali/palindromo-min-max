# 🧩 Palindrome & MinMax – JavaScript

Implementação de funções utilitárias em JavaScript com foco em lógica de programação, manipulação de strings e operações com arrays.

---

## 📖 Descrição

Este projeto apresenta a implementação de dois algoritmos clássicos amplamente utilizados para praticar fundamentos de programação:

- **`isPalindrome(str)`** → Verifica se uma palavra ou frase é um palíndromo  
- **`arrayMaxMin(arr)`** → Identifica e retorna o menor e o maior valor de um array numérico

O principal objetivo é reforçar conceitos essenciais de lógica, estruturas de repetição e comparação de valores, priorizando implementações manuais.

---

## 🚀 Funcionalidades

### ✅ Verificação de Palíndromo

A função `isPalindrome` realiza:

- Normalização de caracteres (lowercase)
- Remoção de espaços da frase
- Inversão manual da string utilizando `for`
- Comparação entre o valor original e o reverso

Exemplo:

```js
isPalindrome("A mala nada na lama")
// → true
