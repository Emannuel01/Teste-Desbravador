## ⚠️ Observação sobre o teste automatizado

Durante a automação do teste, consegui implementar o fluxo até a parte de selecionar datas e preencher os dados da reserva.

Porém, o site possui um **reCAPTCHA**, que impede a continuação automática do teste.

Como o CAPTCHA é uma proteção contra robôs, não é possível automatizar essa parte diretamente com o Cypress. Por isso, utilizei o comando:

```javascript
cy.pause()
```

Assim, o teste é pausado para que o CAPTCHA possa ser resolvido manualmente e depois continuar.

## 💡 Observação

Em um ambiente real de testes, o ideal seria:

* Desativar o CAPTCHA no ambiente de teste, ou
* Utilizar alguma forma de mock para não bloquear a automação

## ✅ Conclusão

O teste foi desenvolvido até onde é possível automatizar, e a limitação encontrada foi tratada de forma adequada.



## ▶️ Como rodar os testes com Cypress

### 📦 Instalar dependências

```bash
yarn install
```

---

### 🧪 Abrir o Cypress (modo interface)

```bash
yarn cypress open
```

ou (caso tenha script no package.json):

```bash
yarn cy:open
```

---

### ⚡ Rodar testes no modo headless (sem interface)

```bash
yarn cypress run
```

---

### 💡 Observação

Caso o comando `cypress` não funcione diretamente, utilize:

```bash
npx cypress open
```

---

### 📁 Local dos testes

Os testes estão dentro da pasta:

```bash
cypress/e2e/
```

---
