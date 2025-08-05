import { useState } from "react";

export default function App() {
  const [custoProduto, setCustoProduto] = useState(0);
  const [frete, setFrete] = useState(0);
  const [embalagem, setEmbalagem] = useState(0);
  const [taxas, setTaxas] = useState(0);
  const [outros, setOutros] = useState(0);
  const [lucro, setLucro] = useState(50);

  const custoTotal =
    parseFloat(custoProduto) +
    parseFloat(frete) +
    parseFloat(embalagem) +
    parseFloat(taxas) +
    parseFloat(outros);

  const precoVenda = custoTotal * (1 + lucro / 100);

  return (
    <div style={{ maxWidth: 500, margin: "auto", padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>Calculadora DarkEvy 💄</h1>

      <label>Custo do Produto (R$)</label>
      <input type="number" value={custoProduto} onChange={(e) => setCustoProduto(e.target.value)} />

      <label>Frete (R$)</label>
      <input type="number" value={frete} onChange={(e) => setFrete(e.target.value)} />

      <label>Embalagem (R$)</label>
      <input type="number" value={embalagem} onChange={(e) => setEmbalagem(e.target.value)} />

      <label>Taxas da Plataforma (R$)</label>
      <input type="number" value={taxas} onChange={(e) => setTaxas(e.target.value)} />

      <label>Outros Custos (R$)</label>
      <input type="number" value={outros} onChange={(e) => setOutros(e.target.value)} />

      <label>Margem de Lucro (%)</label>
      <input type="number" value={lucro} onChange={(e) => setLucro(e.target.value)} />

      <h2 style={{ marginTop: 20 }}>💰 Preço Sugerido: R$ {isNaN(precoVenda) ? "0,00" : precoVenda.toFixed(2)}</h2>
    </div>
  );
}
