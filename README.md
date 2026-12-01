# 🔐 Decodificador de Texto — Challenge ONE

Aplicação web desenvolvida como parte do desafio de Lógica de Programação do programa **ONE (Oracle Next Education)** em parceria com a **Alura**. O projeto permite criptografar e descriptografar mensagens de texto em tempo real utilizando regras específicas de substituição de vogais.

🔗 **Acesse o projeto online:** [decodificador-textos-zeta.vercel.app](https://decodificador-textos-zeta.vercel.app/)

---

## ✨ Funcionalidades

- **Criptografar texto:** Converte palavras e frases seguindo a chave de criptografia do desafio.
- **Descriptografar texto:** Reverte mensagens criptografadas de volta ao texto original.
- **Validação de entrada:** Bloqueia letras maiúsculas, acentos e caracteres especiais, exibindo um alerta visual caso o formato seja inválido.
- **Copiar com um clique:** Botão integrado para copiar o resultado diretamente para a área de transferência, com feedback visual de confirmação.
- **Layout responsivo:** Adaptado para funcionar tanto em desktop quanto em dispositivos móveis.

---

## 🔑 Regras de Criptografia

As chaves utilizadas para converter as vogais são:

| Vogal | Substituída por |
| :---: | :---: |
| `e` | `enter` |
| `i` | `imes` |
| `a` | `ai` |
| `o` | `ober` |
| `u` | `ufat` |

**Exemplo:**
- **Original:** `gato`
- **Criptografado:** `gaitober`

> **Nota:** A aplicação aceita apenas **letras minúsculas** e **sem acentuação**.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da página.
- **CSS3:** Estilização moderna com variáveis CSS, Flexbox, gradientes suaves e responsividade.
- **JavaScript (Vanilla):** Manipulação do DOM, validação com Expressões Regulares (Regex) e integração com a API `Clipboard`.

---

## 📂 Estrutura de Pastas

```text
alura-decodificador-textos/
├── assets/
│   ├── alerta.png
│   ├── logo-alura_2.png
│   ├── lupa.ico
│   └── procurando.png
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## 🚀 Como Executar o Projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/bialboo/alura-decodificador-textos.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd alura-decodificador-textos
   ```
3. Abra o arquivo `index.html` diretamente no seu navegador de preferência (ou utilize a extensão *Live Server* no VS Code).

---

## 👩‍💻 Autora

Desenvolvido por **Beatriz Vieira** — [GitHub](https://github.com/bialboo)
