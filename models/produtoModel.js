// models/produtoModel.js


// Base de dados em memória (antes ficava em produtos.js)
const produtos = [
    { id: 1, nome: 'Notebook', preco: 3500.00, estoque: 10, categoria: 'Informatica' },
    { id: 2, nome: 'Mouse Gamer', preco: 150.00, estoque: 50, categoria: 'Informatica' },
    { id: 3, nome: 'Teclado Mecânico', preco: 450.00, estoque: 30, categoria: 'Informatica' }
];


// Próximo ID disponível; não reutiliza IDs excluídos.
let proximoId = Math.max(0, ...produtos.map(p => p.id)) + 1;


// Retorna todos os produtos
export const listarTodos = () => {
    return produtos;
};


// Filtra produtos por categoria
export const buscarPorCategoria = (categoria) => {
    return produtos.filter(
        p => p.categoria.toLowerCase() === categoria.toLowerCase()
    );
};
