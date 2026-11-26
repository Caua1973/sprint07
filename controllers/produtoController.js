// POST /produtos
export const postProduto = (req, res) => {
    const { nome, preco, estoque, categoria } = req.body ?? {};


    if (!nome || preco === undefined || estoque === undefined
        || typeof categoria !== 'string' || !categoria.trim()) {
        return res.status(400).json({
            mensagem: 'Todos os campos (nome, preco, estoque, categoria) são obrigatórios.'
        });
    }


    const novoProduto = ProdutoModel.criar({ nome, preco, estoque, categoria });
    res.status(201).json(novoProduto);
};


// PUT /produtos/:id
export const putProduto = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco, estoque, categoria } = req.body ?? {};


    if (!nome || preco === undefined || estoque === undefined
        || typeof categoria !== 'string' || !categoria.trim()) {
        return res.status(400).json({
            mensagem: 'Todos os campos (nome, preco, estoque, categoria) devem ser informados.'
        });
    }


    const produtoAtualizado = ProdutoModel.atualizar(id, { nome, preco, estoque, categoria });


    if (!produtoAtualizado) {
        return res.status(404).json({
            mensagem: `Produto com ID ${id} não encontrado para atualização.`
        });
    }


    res.status(200).json(produtoAtualizado);
};
