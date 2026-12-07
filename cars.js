/* ===== CONFIGURAÇÃO DA LOJA — edite aqui ===== */
const LOJA = {
  whatsapp: "5511999999999",          // número do dono: DDI + DDD + número
  instagram: "https://instagram.com/verticemotors",
  roda3d: true                         // false = remove a roda 3D do topo
};

/* foto: pode ser arquivo da pasta /img OU um link completo (https://...) da foto real do carro */
const CARROS = [
  { id: 1, modelo: "Toyota Corolla XEi", ano: "2022/2022", tipo: "Sedã", preco: "R$ 142.900", km: "28.400 km", cambio: "Automático CVT", comb: "Flex", cor: "Prata", hex: "#b9c0c7", motor: "2.0 Dynamic Force 177 cv", foto: "img/corolla.png" },
  { id: 2, modelo: "Honda Civic Touring", ano: "2021/2021", tipo: "Sedã", preco: "R$ 159.900", km: "39.100 km", cambio: "Automático CVT", comb: "Gasolina", cor: "Cinza", hex: "#6b7480", motor: "1.5 Turbo 173 cv", foto: "img/civic.png" },
  { id: 3, modelo: "Jeep Compass Longitude", ano: "2023/2023", tipo: "SUV", preco: "R$ 168.500", km: "15.700 km", cambio: "Automático 9 marchas", comb: "Flex", cor: "Branco", hex: "#e8e8e4", motor: "1.3 Turbo 185 cv", foto: "img/compass.png" },
  { id: 4, modelo: "Toyota Hilux SRX", ano: "2022/2022", tipo: "Picape", preco: "R$ 279.900", km: "41.800 km", cambio: "Automático 6 marchas", comb: "Diesel", cor: "Preto", hex: "#1c1f24", motor: "2.8 Turbo Diesel 204 cv", foto: "img/hilux.png" },
  { id: 5, modelo: "BMW 320i M Sport", ano: "2021/2022", tipo: "Sedã", preco: "R$ 249.000", km: "33.200 km", cambio: "Automático 8 marchas", comb: "Gasolina", cor: "Azul", hex: "#2f4f7f", motor: "2.0 Turbo 184 cv", foto: "img/bmw320i.png" },
  { id: 6, modelo: "VW Polo GTS", ano: "2023/2023", tipo: "Hatch", preco: "R$ 134.900", km: "12.300 km", cambio: "Automático 6 marchas", comb: "Flex", cor: "Vermelho", hex: "#b3261e", motor: "1.4 TSI 150 cv", foto: "img/polo.png" }
];
