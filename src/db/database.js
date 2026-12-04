import Dexie from 'dexie';

export const APP_INFO = {
  nome: 'Meu Pet Chef',
  subtitulo: 'Cardápio & Preparo Saudável',
  autor: 'Bruno Cosme',
  versao: typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.1.1'
};

export const db = new Dexie('MeuPetChefDB');

db.version(1).stores({
  tutores: '++id, nome, telefone',
  animais: '++id, tutorId, nome, especie',
  ingredientes: '++id, nome, categoria',
  suplementos: '++id, nome, marca, validade',
  eventos: '++id, titulo, dataPreparo, tutorId, criadoEm',
  config: 'chave'
});

// Grupos usados para calcular as porcentagens do cardápio
export const GRUPOS_CARDAPIO = [
  { id: 'carne_desossada', label: 'Carne Desossada', cor: 'bg-tomato/15 text-tomato border-tomato/30' },
  { id: 'viscera_muscular', label: 'Víscera Muscular', cor: 'bg-carrot/15 text-carrot border-carrot/30' },
  { id: 'viscera_secretora', label: 'Víscera Secretora', cor: 'bg-amber-500/15 text-amber-700 border-amber-500/30' },
  { id: 'vegetal', label: 'Vegetais', cor: 'bg-broccoli/15 text-broccoli border-broccoli/30' }
];

// Categorias da Tabela TACO (Banco de Dados de Alimentos)
export const CATEGORIAS_INGREDIENTES = [
  { id: 'carnes', label: 'Carnes e derivados', cor: 'bg-red-50 text-tomato border-red-200' },
  { id: 'pescados', label: 'Pescados e frutos do mar', cor: 'bg-sky-50 text-sky-700 border-sky-200' },
  { id: 'ovos', label: 'Ovos e derivados', cor: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'verduras', label: 'Verduras, hortaliças e derivados', cor: 'bg-emerald-50 text-broccoli border-emerald-200' },
  { id: 'frutas', label: 'Frutas e derivados', cor: 'bg-orange-50 text-carrot border-orange-200' },
  { id: 'cereais', label: 'Cereais e derivados', cor: 'bg-yellow-50 text-yellow-800 border-yellow-200' },
  { id: 'leguminosas', label: 'Leguminosas e derivados', cor: 'bg-lime-50 text-lime-800 border-lime-200' },
  { id: 'gorduras', label: 'Gorduras e óleos', cor: 'bg-amber-50 text-amber-800 border-amber-300' },
  { id: 'leite', label: 'Leite e derivados', cor: 'bg-slate-50 text-slate-700 border-slate-200' },
  { id: 'nozes', label: 'Nozes e sementes', cor: 'bg-stone-100 text-stone-700 border-stone-300' },
  { id: 'preparados', label: 'Alimentos preparados', cor: 'bg-chef-50 text-chef-700 border-chef-200' },
  { id: 'bebidas', label: 'Bebidas (alcoólicas e não alcoólicas)', cor: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  { id: 'acucarados', label: 'Produtos açucarados', cor: 'bg-pink-50 text-pink-700 border-pink-200' },
  { id: 'miscelaneas', label: 'Miscelâneas', cor: 'bg-purple-50 text-purple-700 border-purple-200' },
  { id: 'industrializados', label: 'Outros alimentos industrializados', cor: 'bg-gray-100 text-gray-700 border-gray-300' }
];

// Todos os 48 nutrientes por 100g (Tabela 1 + Tabela 2 Ácidos Graxos)
export const NUTRIENTES_PADRAO = [
  { key: 'umidade', label: 'Umidade', unidade: '%', excelCol: 'umidade_pct', grupo: 'Centesimal' },
  { key: 'kcal', label: 'Energia (kcal)', unidade: 'kcal', excelCol: 'energia_kcal', grupo: 'Centesimal' },
  { key: 'kj', label: 'Energia (kJ)', unidade: 'kJ', excelCol: 'energia_kj', grupo: 'Centesimal' },
  { key: 'proteina', label: 'Proteína', unidade: 'g', excelCol: 'proteina_g', grupo: 'Centesimal' },
  { key: 'lipideos', label: 'Lipídeos', unidade: 'g', excelCol: 'lipideos_g', grupo: 'Centesimal' },
  { key: 'colesterol', label: 'Colesterol', unidade: 'mg', excelCol: 'colesterol_mg', grupo: 'Centesimal' },
  { key: 'carboidrato', label: 'Carboidrato', unidade: 'g', excelCol: 'carboidrato_g', grupo: 'Centesimal' },
  { key: 'fibra', label: 'Fibra Alimentar', unidade: 'g', excelCol: 'fibra_alimentar_g', grupo: 'Centesimal' },
  { key: 'cinzas', label: 'Cinzas', unidade: 'g', excelCol: 'cinzas_g', grupo: 'Centesimal' },

  { key: 'calcio', label: 'Cálcio', unidade: 'mg', excelCol: 'calcio_mg', grupo: 'Minerais' },
  { key: 'magnesio', label: 'Magnésio', unidade: 'mg', excelCol: 'magnesio_mg', grupo: 'Minerais' },
  { key: 'manganes', label: 'Manganês', unidade: 'mg', excelCol: 'manganes_mg', grupo: 'Minerais' },
  { key: 'fosforo', label: 'Fósforo', unidade: 'mg', excelCol: 'fosforo_mg', grupo: 'Minerais' },
  { key: 'ferro', label: 'Ferro', unidade: 'mg', excelCol: 'ferro_mg', grupo: 'Minerais' },
  { key: 'sodio', label: 'Sódio', unidade: 'mg', excelCol: 'sodio_mg', grupo: 'Minerais' },
  { key: 'potassio', label: 'Potássio', unidade: 'mg', excelCol: 'potassio_mg', grupo: 'Minerais' },
  { key: 'cobre', label: 'Cobre', unidade: 'mg', excelCol: 'cobre_mg', grupo: 'Minerais' },
  { key: 'zinco', label: 'Zinco', unidade: 'mg', excelCol: 'zinco_mg', grupo: 'Minerais' },

  { key: 'retinol', label: 'Retinol', unidade: 'µg', excelCol: 'retinol_mcg', grupo: 'Vitaminas' },
  { key: 're', label: 'RE', unidade: 'µg', excelCol: 're_mcg', grupo: 'Vitaminas' },
  { key: 'rae', label: 'RAE', unidade: 'µg', excelCol: 'rae_mcg', grupo: 'Vitaminas' },
  { key: 'tiamina', label: 'Tiamina', unidade: 'mg', excelCol: 'tiamina_mg', grupo: 'Vitaminas' },
  { key: 'riboflavina', label: 'Riboflavina', unidade: 'mg', excelCol: 'riboflavina_mg', grupo: 'Vitaminas' },
  { key: 'piridoxina', label: 'Piridoxina', unidade: 'mg', excelCol: 'piridoxina_mg', grupo: 'Vitaminas' },
  { key: 'niacina', label: 'Niacina', unidade: 'mg', excelCol: 'niacina_mg', grupo: 'Vitaminas' },
  { key: 'vitamina_c', label: 'Vitamina C', unidade: 'mg', excelCol: 'vitamina_c_mg', grupo: 'Vitaminas' },

  { key: 'saturados', label: 'Saturados', unidade: 'g', excelCol: 'saturados_g', grupo: 'Ácidos Graxos' },
  { key: 'monoinsaturados', label: 'Monoinsaturados*', unidade: 'g', excelCol: 'monoinsaturados_g', grupo: 'Ácidos Graxos' },
  { key: 'poliinsaturados', label: 'Poliinsaturados*', unidade: 'g', excelCol: 'poliinsaturados_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_12_0', label: '12:0', unidade: 'g', excelCol: '12_0_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_14_0', label: '14:0', unidade: 'g', excelCol: '14_0_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_16_0', label: '16:0', unidade: 'g', excelCol: '16_0_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_18_0', label: '18:0', unidade: 'g', excelCol: '18_0_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_20_0', label: '20:0', unidade: 'g', excelCol: '20_0_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_14_1', label: '14:1', unidade: 'g', excelCol: '14_1_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_16_1', label: '16:1', unidade: 'g', excelCol: '16_1_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_18_1', label: '18:1', unidade: 'g', excelCol: '18_1_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_20_1', label: '20:1', unidade: 'g', excelCol: '20_1_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_18_2_n6', label: '18:2 n-6', unidade: 'g', excelCol: '18_2_n6_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_18_3_n3', label: '18:3 n-3', unidade: 'g', excelCol: '18_3_n3_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_20_4', label: '20:4', unidade: 'g', excelCol: '20_4_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_20_5', label: '20:5', unidade: 'g', excelCol: '20_5_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_22_5', label: '22:5', unidade: 'g', excelCol: '22_5_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_22_6', label: '22:6', unidade: 'g', excelCol: '22_6_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_18_1t', label: '18:1t', unidade: 'g', excelCol: '18_1t_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_18_2t', label: '18:2t', unidade: 'g', excelCol: '18_2t_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_22_0', label: '22:0', unidade: 'g', excelCol: '22_0_g', grupo: 'Ácidos Graxos' },
  { key: 'ag_24_0', label: '24:0', unidade: 'g', excelCol: '24_0_g', grupo: 'Ácidos Graxos' }
];

// Alimentos iniciais com dados oficiais da tabela TACO anexada
export const ALIMENTOS_INICIAIS_TACO = [
  {
    nome: 'Frango, peito, sem pele, cru',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 74.8, kcal: 119, kj: 499, proteina: 21.5, lipideos: 3.0, colesterol: 59, carboidrato: 0, cinzas: 1.0,
      calcio: 7, magnesio: 31, manganes: 0.01, fosforo: 222, ferro: 0.4, sodio: 56, potassio: 267, cobre: 0.03, zinco: 0.7,
      retinol: 2, re: 2, rae: 2, tiamina: 0.1, niacina: 5.86,
      saturados: 1.1, monoinsaturados: 1.3, poliinsaturados: 0, ag_14_0: 0.03, ag_16_0: 0.79, ag_18_0: 0.25,
      ag_22_0: 0.01, ag_16_1: 0.16, ag_18_1: 1.16, ag_20_1: 0.01, ag_18_3_n3: 0.01, ag_20_4: 0.02, ag_18_1t: 0.01
    }
  },
  {
    nome: 'Frango, peito, sem pele, cozido',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 65.6, kcal: 163, kj: 681, proteina: 31.5, lipideos: 3.2, colesterol: 89, carboidrato: 0, cinzas: 1.0,
      calcio: 6, magnesio: 14, fosforo: 224, ferro: 0.3, sodio: 36, potassio: 231, cobre: 0.02, zinco: 0.9,
      tiamina: 0.1, niacina: 7.6,
      saturados: 1.1, monoinsaturados: 1.1, poliinsaturados: 0.6, ag_14_0: 0.02, ag_16_0: 0.74, ag_18_0: 0.33,
      ag_20_0: 0.01, ag_16_1: 0.07, ag_18_1: 0.98, ag_20_1: 0.01, ag_18_2_n6: 0.53, ag_18_3_n3: 0.02, ag_18_1t: 0.04, ag_18_2t: 0.01
    }
  },
  {
    nome: 'Frango, sobrecoxa, sem pele, crua',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 72.7, kcal: 162, kj: 677, proteina: 17.6, lipideos: 9.6, colesterol: 84, carboidrato: 0, cinzas: 0.9,
      calcio: 6, magnesio: 26, manganes: 0.02, fosforo: 187, ferro: 0.9, sodio: 80, potassio: 241, cobre: 0.06, zinco: 1.7,
      retinol: 4, re: 4, rae: 4, tiamina: 0.12, riboflavina: 0.06, niacina: 4.06,
      saturados: 3.0, monoinsaturados: 4.5, poliinsaturados: 1.6, ag_14_0: 0.06, ag_16_0: 2.3, ag_18_0: 0.61,
      ag_20_0: 0.01, ag_22_0: 0.02, ag_16_1: 0.57, ag_18_1: 3.87, ag_20_1: 0.02, ag_18_2_n6: 1.45, ag_18_3_n3: 0.04, ag_20_4: 0.05, ag_18_1t: 0.03
    }
  },
  {
    nome: 'Frango, coração, cru',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 69.1, kcal: 222, kj: 927, proteina: 12.6, lipideos: 18.6, colesterol: 159, carboidrato: 0, cinzas: 0.8,
      calcio: 6, magnesio: 20, manganes: 0.05, fosforo: 193, ferro: 4.1, sodio: 95, potassio: 220, cobre: 0.2, zinco: 2.0,
      retinol: 9, re: 9, rae: 9, tiamina: 0.23, riboflavina: 0.35, niacina: 3.39,
      saturados: 4.9, monoinsaturados: 6.3, poliinsaturados: 3.4, ag_14_0: 0.12, ag_16_0: 3.49, ag_18_0: 1.16,
      ag_20_0: 0.01, ag_22_0: 0.01, ag_16_1: 0.66, ag_18_1: 5.56, ag_20_1: 0.06, ag_18_2_n6: 3.15, ag_18_3_n3: 0.13, ag_20_4: 0.09, ag_18_1t: 0.09
    }
  },
  {
    nome: 'Frango, fígado, cru',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 77.8, kcal: 106, kj: 446, proteina: 17.6, lipideos: 3.5, colesterol: 341, carboidrato: 0, cinzas: 1.2,
      calcio: 6, magnesio: 28, manganes: 0.35, fosforo: 344, ferro: 9.5, sodio: 82, potassio: 281, cobre: 0.26, zinco: 3.7,
      retinol: 3863, re: 3863, rae: 3863, tiamina: 0.62, riboflavina: 0.56, niacina: 6.36,
      saturados: 1.3, monoinsaturados: 0.7, poliinsaturados: 0.6, ag_14_0: 0.02, ag_16_0: 0.69, ag_18_0: 0.58,
      ag_20_0: 0.01, ag_22_0: 0.01, ag_24_0: 0.01, ag_16_1: 0.05, ag_18_1: 0.58, ag_20_1: 0.01, ag_18_2_n6: 0.38,
      ag_18_3_n3: 0.01, ag_20_4: 0.13, ag_22_5: 0.03, ag_22_6: 0.02, ag_18_1t: 0.01
    }
  },
  {
    nome: 'Carne, bovina, patinho, sem gordura, cru',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 72.9, kcal: 133, kj: 558, proteina: 21.7, lipideos: 4.5, colesterol: 56, carboidrato: 0, cinzas: 1.0,
      calcio: 3, magnesio: 20, manganes: 0.01, fosforo: 170, ferro: 1.8, sodio: 49, potassio: 318, cobre: 0.05, zinco: 4.5,
      retinol: 2, re: 2, rae: 2, tiamina: 0.11, riboflavina: 0.08, niacina: 3.61,
      saturados: 2.0, monoinsaturados: 1.9, poliinsaturados: 0.2, ag_14_0: 0.11, ag_16_0: 1.08, ag_18_0: 0.66,
      ag_22_0: 0.01, ag_16_1: 0.17, ag_18_1: 1.65, ag_20_1: 0.01, ag_18_2_n6: 0.1, ag_18_3_n3: 0.02, ag_20_4: 0.03, ag_18_1t: 0.07, ag_18_2t: 0.01
    }
  },
  {
    nome: 'Carne, bovina, músculo, sem gordura, cru',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 72.4, kcal: 142, kj: 592, proteina: 21.6, lipideos: 5.5, colesterol: 51, carboidrato: 0, cinzas: 1.0,
      calcio: 4, magnesio: 17, fosforo: 162, ferro: 1.9, sodio: 66, potassio: 296, cobre: 0.05, zinco: 3.7,
      retinol: 2, re: 2, rae: 2, tiamina: 0.09, riboflavina: 0.19, piridoxina: 0.04, niacina: 2.79,
      saturados: 2.2, monoinsaturados: 2.6, poliinsaturados: 0.1, ag_14_0: 0.12, ag_16_0: 1.27, ag_18_0: 0.71,
      ag_20_0: 0.01, ag_22_0: 0.01, ag_16_1: 0.21, ag_18_1: 2.35, ag_20_1: 0.01, ag_18_2_n6: 0.07, ag_18_3_n3: 0.01, ag_20_4: 0.01, ag_18_1t: 0.08, ag_18_2t: 0.02
    }
  },
  {
    nome: 'Carne, bovina, fígado, cru',
    categoria: 'carnes',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 71.3, kcal: 141, kj: 590, proteina: 20.7, lipideos: 5.4, colesterol: 393, carboidrato: 1.1, cinzas: 1.5,
      calcio: 4, magnesio: 12, manganes: 0.26, fosforo: 334, ferro: 5.6, sodio: 76, potassio: 265, cobre: 9.01, zinco: 3.5,
      retinol: 7937, re: 7937, rae: 7937, tiamina: 0.14, riboflavina: 0.9, niacina: 10.66,
      saturados: 2.8, monoinsaturados: 1.5, poliinsaturados: 0.1, ag_14_0: 0.18, ag_16_0: 1.28, ag_18_0: 1.44,
      ag_20_0: 0.01, ag_22_0: 0.01, ag_16_1: 0.09, ag_18_1: 1.43, ag_20_1: 0.01, ag_18_2_n6: 0.05, ag_18_1t: 0.16, ag_18_2t: 0.05
    }
  },
  {
    nome: 'Sardinha, inteira, crua',
    categoria: 'pescados',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 76.6, kcal: 114, kj: 477, proteina: 21.1, lipideos: 2.7, colesterol: 61, carboidrato: 0, cinzas: 1.6,
      calcio: 167, magnesio: 29, manganes: 0.1, fosforo: 294, ferro: 1.3, sodio: 60, potassio: 312, cobre: 0.13, zinco: 1.3,
      riboflavina: 0.07, niacina: 7.7,
      saturados: 1.7, monoinsaturados: 0.5, poliinsaturados: 0.2, ag_14_0: 0.21, ag_16_0: 1.0, ag_18_0: 0.27,
      ag_20_0: 0.02, ag_22_0: 0.01, ag_24_0: 0.01, ag_16_1: 0.13, ag_18_1: 0.28, ag_20_1: 0.02, ag_18_2_n6: 0.03, ag_18_3_n3: 0.02, ag_20_4: 0.01, ag_20_5: 0.03, ag_22_6: 0.06
    }
  },
  {
    nome: 'Ovo, de galinha, inteiro, cozido/10minutos',
    categoria: 'ovos',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 75.8, kcal: 146, kj: 610, proteina: 13.3, lipideos: 9.5, colesterol: 397, carboidrato: 0.6, cinzas: 0.8,
      calcio: 49, magnesio: 11, manganes: 0.02, fosforo: 184, ferro: 1.5, sodio: 146, potassio: 139, cobre: 0.04, zinco: 1.2,
      retinol: 32, tiamina: 0.08, riboflavina: 0.3,
      saturados: 2.9, monoinsaturados: 3.8, poliinsaturados: 1.1, ag_14_0: 0.02, ag_16_0: 2.07, ag_18_0: 0.76,
      ag_22_0: 0.01, ag_16_1: 0.21, ag_18_1: 3.51, ag_20_1: 0.02, ag_18_2_n6: 0.94, ag_18_3_n3: 0.02, ag_20_4: 0.12, ag_22_6: 0.02, ag_18_1t: 0.02
    }
  },
  {
    nome: 'Abóbora, cabotian, cozida',
    categoria: 'verduras',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 86.4, kcal: 48, kj: 201, proteina: 1.4, lipideos: 0.7, carboidrato: 10.8, fibra: 2.5, cinzas: 0.7,
      calcio: 8, magnesio: 9, manganes: 0.26, fosforo: 33, ferro: 0.3, sodio: 1, potassio: 199, cobre: 0.06, zinco: 0.3,
      tiamina: 0.08, piridoxina: 0.07, vitamina_c: 7.5,
      saturados: 0.1, monoinsaturados: 0.2, poliinsaturados: 0.2, ag_16_0: 0.12, ag_18_0: 0.02, ag_18_1: 0.22, ag_18_2_n6: 0.15, ag_18_3_n3: 0.08
    }
  },
  {
    nome: 'Abobrinha, italiana, cozida',
    categoria: 'verduras',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 95.3, kcal: 15, kj: 63, proteina: 1.1, lipideos: 0.2, carboidrato: 3.0, fibra: 1.6, cinzas: 0.4,
      calcio: 17, magnesio: 17, manganes: 0.11, fosforo: 22, ferro: 0.2, sodio: 1, potassio: 126, cobre: 0.01, zinco: 0.3,
      tiamina: 0.05, piridoxina: 0.06, vitamina_c: 2.1,
      saturados: 0.1, poliinsaturados: 0.1, ag_16_0: 0.05, ag_18_2_n6: 0.03, ag_18_3_n3: 0.03
    }
  },
  {
    nome: 'Cenoura, cozida',
    categoria: 'verduras',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 91.7, kcal: 30, kj: 125, proteina: 0.8, lipideos: 0.2, carboidrato: 6.7, fibra: 2.6, cinzas: 0.6,
      calcio: 26, magnesio: 14, manganes: 0.05, fosforo: 27, ferro: 0.1, sodio: 8, potassio: 176, cobre: 0.02, zinco: 0.2,
      re: 612, rae: 306, tiamina: 0.07, piridoxina: 0.06, niacina: 2.68,
      poliinsaturados: 0.1, ag_16_0: 0.03, ag_18_2_n6: 0.12
    }
  },
  {
    nome: 'Batata, doce, cozida',
    categoria: 'verduras',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 80.4, kcal: 77, kj: 321, proteina: 0.6, lipideos: 0.1, carboidrato: 18.4, fibra: 2.2, cinzas: 0.4,
      calcio: 17, magnesio: 11, manganes: 0.14, fosforo: 15, ferro: 0.2, sodio: 3, potassio: 148, cobre: 0.06, zinco: 0.1,
      tiamina: 0.08, piridoxina: 0.05, niacina: 2.57, vitamina_c: 23.8
    }
  },
  {
    nome: 'Brócolis, cozido',
    categoria: 'verduras',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 92.6, kcal: 25, kj: 103, proteina: 2.1, lipideos: 0.5, carboidrato: 4.4, fibra: 3.4, cinzas: 0.4,
      calcio: 51, magnesio: 15, manganes: 0.12, fosforo: 33, ferro: 0.5, sodio: 2, potassio: 119, cobre: 0.08, zinco: 0.2,
      tiamina: 0.04, riboflavina: 0.03, vitamina_c: 42.0,
      saturados: 0.1, poliinsaturados: 0.2, ag_16_0: 0.08, ag_18_0: 0.01, ag_16_1: 0.01, ag_18_1: 0.02, ag_18_2_n6: 0.06, ag_18_3_n3: 0.1
    }
  },
  {
    nome: 'Arroz, integral, cozido',
    categoria: 'cereais',
    dadosCompletos: true,
    nutrientes100g: {
      umidade: 70.1, kcal: 124, kj: 517, proteina: 2.6, lipideos: 1.0, carboidrato: 25.8, fibra: 2.7, cinzas: 0.5,
      calcio: 5, magnesio: 59, manganes: 0.63, fosforo: 106, ferro: 0.3, sodio: 1, potassio: 75, cobre: 0.02, zinco: 0.7,
      tiamina: 0.08, piridoxina: 0.08
    }
  },
  {
    nome: 'Azeite, de oliva, extra virgem',
    categoria: 'gorduras',
    dadosCompletos: true,
    nutrientes100g: {
      kcal: 884, kj: 3699, lipideos: 100.0,
      saturados: 14.9, monoinsaturados: 75.5, poliinsaturados: 9.5,
      ag_16_0: 11.3, ag_18_0: 2.96, ag_20_0: 0.38, ag_22_0: 0.12, ag_24_0: 0.05,
      ag_16_1: 1.09, ag_18_1: 74.01, ag_20_1: 0.25, ag_18_2_n6: 8.74, ag_18_3_n3: 0.75
    }
  }
];

export async function inicializarBancoSeVazio() {
  const qtd = await db.ingredientes.count();
  if (qtd > 0) return;

  await db.ingredientes.bulkAdd(ALIMENTOS_INICIAIS_TACO);
  await db.config.put({
    chave: 'responsavelPadrao',
    nome: '',
    crmv: ''
  });
}