# Quicklist — Lista de Compras

Aplicação web minimalista para gerenciamento de uma lista de compras semanal, permitindo adicionar itens, marcá-los como concluídos e removê-los com feedback visual.

## Captura de Tela

![Interface da lista de compras Quicklist](docs/preview.png)

## Funcionalidades

- **Adição de Itens**: Campo de entrada com botão de confirmação para inserir novos produtos na lista dinamicamente.
- **Marcação de Conclusão**: Caixa de seleção estilizada em cada item para indicar produtos já adquiridos.
- **Remoção com Notificação**: Exclusão individual de itens por meio do ícone de lixeira, exibindo uma barra de alerta informando que o item foi removido da lista.

## Estrutura de Arquivos

| Caminho | Descrição |
| :--- | :--- |
| `index.html` | Estrutura semântica da página com cabeçalho, logotipo, formulário de entrada, lista de itens e barra de notificação de remoção. |
| `script.js` | Manipulação do DOM para criação dinâmica de novos itens (`<li>`), eventos de exclusão e exibição/ocultação do alerta de item removido. |
| `styles/index.css` | Arquivo central que importa todos os módulos de estilo do projeto. |
| `styles/global.css` | Reset básico, variáveis CSS (cores, tipografia) e regras globais de layout. |
| `styles/logo.css` | Estilização da área do logotipo no topo da página. |
| `styles/titulo.css` | Estilização do título principal ("Compras da semana") e link de navegação. |
| `styles/put-items.css` | Estilos do campo de texto e do botão de adicionar item. |
| `styles/itens.css` | Estilização da lista de compras, checkboxes personalizados e botões de exclusão. |
| `styles/remove.css` | Estilização da barra de alerta exibida após a remoção de um item. |
| `assets/` | Logotipo (`logo.svg`) e ícones vetoriais utilizados nos checkboxes, alertas e ações de exclusão. |

## Tecnologias Utilizadas

- HTML5
- CSS3 (modularizado por componente)
- JavaScript (Vanilla JS)

## Como Executar

1. Clone o repositório:

```bash
git clone https://github.com/LeonardoPick/Lista-de-compras.git
```

2. Abra o arquivo `index.html` no navegador ou inicie um servidor estático local:

```bash
python -m http.server 8080
```
