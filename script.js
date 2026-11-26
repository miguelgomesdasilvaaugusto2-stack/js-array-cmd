// 1
const servidores = [
  { nome: "Servidor Web", status: "Online", cpu: 45 },
  { nome: "Banco de Dados", status: "Online", cpu: 78 },
  { nome: "Servidor de Backup", status: "Offline", cpu: 0 },
  { nome: "API Pagamentos", status: "Online", cpu: 92 },
];

servidores.forEach((i) => {
  console.log(`Servidor: ${i.nome} - Status: ${i.status}`);
  if (i.cpu > 80) {
    console.log(`ALERTA: Alto consumo de CPU no ${i.nome}!`);
  }
});


console.log("==============================================");


// 2
const produtos = [
  { nome: "Mouse Gamer", preco: 150 },
  { nome: "Teclado Mecânico", preco: 300 },
  { nome: "Headset USB", preco: 200 },
  { nome: "Mousepad XL", preco: 80 },
];

const produtosReajustados = produtos.map((object) => {
  return {
    ...object,
    preco: object.preco * 1.1,
  };
});

console.log(produtos);
console.log(produtosReajustados);


console.log("==============================================");


// 3
const candidatos = [
  { nome: "Lucas", notaTecnica: 8.5, possuiPortfolio: true },
  { nome: "Mariana", notaTecnica: 6.0, possuiPortfolio: true },
  { nome: "Pedro", notaTecnica: 9.0, possuiPortfolio: false },
  { nome: "Juliana", notaTecnica: 7.5, possuiPortfolio: true },
  { nome: "Rafael", notaTecnica: 5.5, possuiPortfolio: false },
];

const aprovados = candidatos.filter((object) => {
  return object.notaTecnica >= 7.0 && object.possuiPortfolio === true;
});

console.log(aprovados);


console.log("==============================================");


// 4
const clientes = [
  { id: 101, nome: "Empresa Alpha", plano: "Básico" },
  { id: 102, nome: "Tech Solutions", plano: "Enterprise" },
  { id: 103, nome: "Comércio Silva", plano: "Pro" },
  { id: 104, nome: "Inova Web", plano: "Enterprise" },
];

const idBuscado = 103; // Se muda para 999 dá como 'TypeError: Cannot read properties of undefined'

const clienteEncontrado = clientes.find((cliente) => {
    return cliente.id === idBuscado;
});

if (clienteEncontrado) {
    console.log(`Cliente localizado: ${clienteEncontrado.nome} - Plano: ${clienteEncontrado.plano}`);
} else {
    console.log('"Cliente não encontrado no sistema.');
}



console.log("==============================================");


// 5
const vendasDoDia = [
{ idVenda: 1, produto: "Cabo HDMI", valor: 35.00 },
{ idVenda: 2, produto: "SSD 480GB", valor: 240.00 },
{ idVenda: 3, produto: "Fonte 500W", valor: 310.00 },
{ idVenda: 4, produto: "Pendrive 64GB", valor: 45.00 }
];

const faturamentoTotal = vendasDoDia.reduce((value, venda) => {
    return value + venda.valor;
}, 0);

console.log(`Faturamento total do dia: ${faturamentoTotal}`);



console.log("==============================================");


// 6
const funcionarios = ['ana.silva', 'carlos.souza', 'beatriz.lima'];

const listaComForEach = funcionarios.forEach((funcionario) => {
    return funcionario + '@empresa.com.br';
});
console.log(listaComForEach);


const listaComMap = funcionarios.map((funcionario) => {
    return funcionario + '@empresa.com.br';
});
console.log(listaComMap);

// O map serve própriamente para criar um novo array a partir do array original (como neste caso), já o .forEach lê os valores dentro da lista e retorna um resultado externo (pode fazer um console.log ou modificar uma variável externa, neste caso, retonará 'undefined', pois não pode fazer tais ações).
