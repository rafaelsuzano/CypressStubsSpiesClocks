# 🧪 CypressStubsSpiesClocks

Este projeto demonstra o uso avançado de **Cypress** para testes automatizados, focando em técnicas de **stubs**, **spies** e **clocks** para controle de dependências, monitoramento de funções e manipulação de tempo nos testes.

---

## 📁 Estrutura do Projeto

```
CypressStubsSpiesClocks/
├── cypress/
│   ├── e2e/
│   │   ├── clocks.cy.js         # Testes com cy.clock e cy.tick
│   │   ├── spies.cy.js          # Testes com cy.spy
│   │   ├── todos_stub.cy.js     # Testes com cy.stub em requisições
│   │   └── todos.cy.js          # Testes de todos sem stub
│   ├── fixtures/
│   │   ├── example.json         # Dados mockados para os testes
│   │   └── index.html           # HTML de apoio para testes
│   └── support/
│       ├── commands.js          # Comandos customizados do Cypress
│       └── e2e.js               # Configurações globais de suporte
├── cypress.config.js            # Configuração do Cypress
├── package.json                 # Dependências e scripts do projeto
├── .gitignore                   # Arquivos e pastas ignorados pelo Git
```

---

## 🚀 Como Executar

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Execute os testes no modo interativo:**
   ```bash
   npx cypress open
   ```

3. **Execute os testes no modo headless:**
   ```bash
   npx cypress run
   ```

---

## 🛠️ Tecnologias Utilizadas

- [Cypress](https://www.cypress.io/) — Framework de testes E2E
- JavaScript (ES6+)

---

## ✨ Funcionalidades Demonstradas

- **Stubs:** Interceptação e simulação de respostas de APIs e funções.
- **Spies:** Monitoramento de chamadas de funções e métodos.
- **Clocks:** Manipulação de tempo e timers para testar funcionalidades assíncronas e temporizadas.

---

## 📄 Licença

MIT

---

## 👨‍💻 Autor

Rafael Suzano Cruz