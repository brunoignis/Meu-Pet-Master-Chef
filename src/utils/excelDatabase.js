import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import * as XLSX from 'xlsx';
import { db, CATEGORIAS_INGREDIENTES, NUTRIENTES_PADRAO } from '../db/database';

function normalizarTexto(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function parseNumeroOpcional(val) {
  if (val === null || val === undefined) return null;
  const txt = String(val).trim();
  if (txt === '') return null;
  const upper = txt.toUpperCase();
  if (upper === 'NA' || upper === '*') return null;
  if (upper === 'TR') return 0;

  // Trata notas tipo "20a", "446b" retirando apenas letras no final se houver número antes
  const limpo = txt.replace(',', '.').replace(/([0-9])[a-zA-Z]+$/g, '$1').replace(/[^0-9.-]/g, '');
  if (limpo === '' || limpo === '-' || limpo === '.') return null;
  const n = parseFloat(limpo);
  return Number.isFinite(n) ? n : null;
}

function resolverCategoria(valor) {
  const norm = normalizarTexto(valor);
  if (norm.includes('cereal') || norm.includes('cereais')) return 'cereais';
  if (norm.includes('verdura') || norm.includes('hortalica') || norm === 'vegetal' || norm === 'vegetais') return 'verduras';
  if (norm.includes('fruta') || norm.includes('fruto')) return 'frutas';
  if (norm.includes('gordura') || norm.includes('oleo')) return 'gorduras';
  if (norm.includes('pescado') || norm.includes('peixe') || norm.includes('frutos do mar')) return 'pescados';
  if (norm.includes('carne') || norm.includes('viscera')) return 'carnes';
  if (norm.includes('leite')) return 'leite';
  if (norm.includes('bebida')) return 'bebidas';
  if (norm.includes('ovo')) return 'ovos';
  if (norm.includes('acucar')) return 'acucarados';
  if (norm.includes('miscel')) return 'miscelaneas';
  if (norm.includes('industrial')) return 'industrializados';
  if (norm.includes('preparad')) return 'preparados';
  if (norm.includes('legumin')) return 'leguminosas';
  if (norm.includes('noz') || norm.includes('semente')) return 'nozes';

  const direta = CATEGORIAS_INGREDIENTES.find((c) => c.id === norm);
  return direta ? direta.id : 'preparados';
}

function labelCategoria(catId) {
  return CATEGORIAS_INGREDIENTES.find((c) => c.id === catId)?.label || catId;
}

function parseDataExcel(val) {
  if (!val) return '';
  if (val instanceof Date && !isNaN(val.getTime())) {
    return val.toISOString().slice(0, 10);
  }
  if (typeof val === 'number') {
    const parsed = XLSX.SSF.parse_date_code(val);
    if (parsed) {
      const m = String(parsed.m).padStart(2, '0');
      const d = String(parsed.d).padStart(2, '0');
      return `${parsed.y}-${m}-${d}`;
    }
  }
  const txt = String(val).trim();
  const brMatch = txt.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (brMatch) return `${brMatch[3]}-${brMatch[2]}-${brMatch[1]}`;
  const isoMatch = txt.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) return txt;
  return '';
}

function formatarDataBR(iso) {
  if (!iso) return '';
  const p = String(iso).split('-');
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}

async function enviarArquivoExcel(wb, nomeArquivo) {
  const base64SemPrefixo = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
  const arrayBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blobWeb = new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });

  if (Capacitor.isNativePlatform()) {
    await Filesystem.writeFile({
      path: nomeArquivo,
      data: base64SemPrefixo,
      directory: Directory.Cache
    });
    const uriResult = await Filesystem.getUri({
      directory: Directory.Cache,
      path: nomeArquivo
    });
    await Share.share({
      title: nomeArquivo,
      url: uriResult.uri,
      dialogTitle: 'Salvar ou Compartilhar Planilha Excel'
    });
  } else {
    const url = URL.createObjectURL(blobWeb);
    const a = document.createElement('a');
    a.href = url;
    a.download = nomeArquivo;
    a.click();
    URL.revokeObjectURL(url);
  }
}

function montarWorkbook({ ingredientes = [], suplementos = [] }) {
  const wb = XLSX.utils.book_new();

  const cabIng = ['nome', 'categoria', 'dados_completos', ...NUTRIENTES_PADRAO.map((n) => n.excelCol)];
  const linhasIng = ingredientes.map((ing) => [
    ing.nome || '',
    labelCategoria(ing.categoria),
    ing.dadosCompletos ? 'SIM' : 'NAO',
    ...NUTRIENTES_PADRAO.map((n) => {
      const val = ing.nutrientes100g?.[n.key];
      return val === null || val === undefined || val === '' ? '' : Number(val);
    })
  ]);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([cabIng, ...linhasIng]), 'Ingredientes');

  const cabSup = ['nome', 'marca', 'lote', 'validade', 'unidade'];
  const linhasSup = suplementos.map((s) => [
    s.nome || '',
    s.marca || '',
    s.lote || '',
    formatarDataBR(s.validade),
    s.unidade || 'g'
  ]);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([cabSup, ...linhasSup]), 'Suplementos');

  const cabSub = ['suplemento_nome', 'substancia', 'quantidade', 'unidade'];
  const linhasSub = [];
  suplementos.forEach((s) => {
    (s.substancias || []).forEach((sub) => {
      linhasSub.push([
        s.nome || '',
        sub.nome || '',
        sub.quantidade === null || sub.quantidade === undefined ? '' : Number(sub.quantidade),
        sub.unidade || ''
      ]);
    });
  });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([cabSub, ...linhasSub]), 'Suplementos_Substancias');

  const instrucoes = [
    ['INSTRUÇÕES - MEU PET CHEF (PADRÃO TACO 100g)'],
    [''],
    ['CATEGORIAS ACEITAS NA ABA INGREDIENTES:'],
    ...CATEGORIAS_INGREDIENTES.map((c) => [`- ${c.label}`]),
    [''],
    ['REGRAS:'],
    ['- Todos os nutrientes são calculados para 100 g do alimento.'],
    ['- Campos ausentes, NA ou * podem ficar em branco. Valores "Tr" são importados como 0.'],
    ['- Você pode usar os nomes de coluna do modelo (ex: energia_kcal) ou os cabeçalhos da TACO (ex: Energia (kcal), 18:2 n-6 (g)).']
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(instrucoes), 'Instrucoes');

  return wb;
}

export async function baixarModeloExcel() {
  const exemplosIngredientes = [
    {
      nome: 'Frango, peito, sem pele, cru',
      categoria: 'carnes',
      dadosCompletos: true,
      nutrientes100g: {
        umidade: 74.8, kcal: 119, kj: 499, proteina: 21.5, lipideos: 3.0, colesterol: 59,
        carboidrato: 0, cinzas: 1.0, calcio: 7, magnesio: 31, fosforo: 222, ferro: 0.4, sodio: 56, potassio: 267
      }
    }
  ];
  const exemplosSuplementos = [
    {
      nome: 'Suplemento Exemplo',
      marca: 'VetCare',
      lote: 'L2026',
      validade: '2026-12-31',
      unidade: 'g',
      substancias: [{ nome: 'Cálcio', quantidade: 210, unidade: 'mg' }]
    }
  ];
  const wb = montarWorkbook({ ingredientes: exemplosIngredientes, suplementos: exemplosSuplementos });
  await enviarArquivoExcel(wb, 'modelo_meu_pet_chef_taco.xlsx');
}

export async function exportarBancoExcel() {
  const ingredientes = await db.ingredientes.orderBy('nome').toArray();
  const suplementos = await db.suplementos.orderBy('nome').toArray();
  const wb = montarWorkbook({ ingredientes, suplementos });
  await enviarArquivoExcel(wb, `banco_meu_pet_chef_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

function extrairNutrientesDaLinha(linhaNormalizada) {
  const nutrientes = {};
  let temAlgumDado = false;

  const aliases = {
    lipideos: ['gordura', 'gordura_g', 'lipideos (g)'],
    umidade: ['umidade (%)'],
    kcal: ['energia (kcal)', 'kcal'],
    kj: ['energia (kj)', 'kj'],
    fibra: ['fibra alimentar (g)', 'fibra alimentar', 'fibra'],
    vitamina_c: ['vitamina c (mg)', 'vitamina c'],
    monoinsaturados: ['monoinsaturados* (g)', 'monoinsaturados*', 'monoinsaturados'],
    poliinsaturados: ['poliinsaturados* (g)', 'poliinsaturados*', 'poliinsaturados']
  };

  NUTRIENTES_PADRAO.forEach((n) => {
    const candidatos = [
      normalizarTexto(n.excelCol),
      normalizarTexto(n.key),
      normalizarTexto(n.label),
      normalizarTexto(`${n.label} (${n.unidade})`),
      normalizarTexto(`${n.label}(${n.unidade})`),
      ...(aliases[n.key] || []).map(normalizarTexto)
    ];

    let encontrado;
    for (const c of candidatos) {
      if (Object.prototype.hasOwnProperty.call(linhaNormalizada, c)) {
        encontrado = linhaNormalizada[c];
        break;
      }
    }
    const numero = parseNumeroOpcional(encontrado);
    nutrientes[n.key] = numero;
    if (numero !== null) temAlgumDado = true;
  });

  return { nutrientes, temAlgumDado };
}

export async function importarBancoExcel(file, { atualizarExistentes = true } = {}) {
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { type: 'array', cellDates: true });

  const resumo = {
    ingAdicionados: 0,
    ingAtualizados: 0,
    ingIgnorados: 0,
    supAdicionados: 0,
    supAtualizados: 0,
    supIgnorados: 0
  };

  const nomeAbaIng = wb.SheetNames.find((s) => normalizarTexto(s) === 'ingredientes');
  if (nomeAbaIng) {
    const linhas = XLSX.utils.sheet_to_json(wb.Sheets[nomeAbaIng], { defval: '' });
    const existentes = await db.ingredientes.toArray();
    const mapaExistentes = new Map(existentes.map((i) => [normalizarTexto(i.nome), i]));

    for (const raw of linhas) {
      const linhaNorm = {};
      Object.keys(raw).forEach((k) => {
        linhaNorm[normalizarTexto(k)] = raw[k];
      });

      const nome = String(linhaNorm.nome || linhaNorm['descricao dos alimentos'] || '').trim();
      if (!nome) continue;

      const categoria = resolverCategoria(linhaNorm.categoria);
      const { nutrientes, temAlgumDado } = extrairNutrientesDaLinha(linhaNorm);

      const colCompleto = normalizarTexto(linhaNorm.dados_completos);
      let dadosCompletos = temAlgumDado;
      if (colCompleto === 'nao' || colCompleto === 'não' || colCompleto === 'false' || colCompleto === '0') {
        dadosCompletos = false;
      } else if (colCompleto === 'sim' || colCompleto === 'true' || colCompleto === '1') {
        dadosCompletos = true;
      }

      const payload = { nome, categoria, dadosCompletos, nutrientes100g: nutrientes };
      const chave = normalizarTexto(nome);
      const jaExiste = mapaExistentes.get(chave);

      if (jaExiste) {
        if (atualizarExistentes) {
          await db.ingredientes.update(jaExiste.id, payload);
          resumo.ingAtualizados++;
        } else {
          resumo.ingIgnorados++;
        }
      } else {
        const novoId = await db.ingredientes.add(payload);
        mapaExistentes.set(chave, { ...payload, id: novoId });
        resumo.ingAdicionados++;
      }
    }
  }

  const mapaSubstancias = new Map();
  const nomeAbaSub = wb.SheetNames.find((s) => normalizarTexto(s).includes('substancia'));
  if (nomeAbaSub) {
    const linhasSub = XLSX.utils.sheet_to_json(wb.Sheets[nomeAbaSub], { defval: '' });
    for (const raw of linhasSub) {
      const linhaNorm = {};
      Object.keys(raw).forEach((k) => {
        linhaNorm[normalizarTexto(k)] = raw[k];
      });
      const supNome = normalizarTexto(linhaNorm.suplemento_nome || linhaNorm.suplemento);
      const substancia = String(linhaNorm.substancia || linhaNorm.nome || '').trim();
      if (!supNome || !substancia) continue;

      const qtd = parseNumeroOpcional(linhaNorm.quantidade) ?? 0;
      const unid = String(linhaNorm.unidade || 'mg').trim();
      const lista = mapaSubstancias.get(supNome) || [];
      lista.push({ nome: substancia, quantidade: qtd, unidade: unid });
      mapaSubstancias.set(supNome, lista);
    }
  }

  const nomeAbaSup = wb.SheetNames.find((s) => normalizarTexto(s) === 'suplementos');
  if (nomeAbaSup) {
    const linhasSup = XLSX.utils.sheet_to_json(wb.Sheets[nomeAbaSup], { defval: '' });
    const existentesSup = await db.suplementos.toArray();
    const mapaSupExistentes = new Map(existentesSup.map((s) => [normalizarTexto(s.nome), s]));

    for (const raw of linhasSup) {
      const linhaNorm = {};
      Object.keys(raw).forEach((k) => {
        linhaNorm[normalizarTexto(k)] = raw[k];
      });

      const nome = String(linhaNorm.nome || '').trim();
      if (!nome) continue;

      const chave = normalizarTexto(nome);
      const jaExiste = mapaSupExistentes.get(chave);
      const substanciasAba = mapaSubstancias.get(chave);

      const payload = {
        nome,
        marca: String(linhaNorm.marca || '').trim(),
        lote: String(linhaNorm.lote || '').trim(),
        validade: parseDataExcel(linhaNorm.validade),
        unidade: String(linhaNorm.unidade || 'g').trim() || 'g',
        fotos: jaExiste?.fotos || [],
        substancias: substanciasAba || jaExiste?.substancias || []
      };

      if (jaExiste) {
        if (atualizarExistentes) {
          await db.suplementos.update(jaExiste.id, payload);
          resumo.supAtualizados++;
        } else {
          resumo.supIgnorados++;
        }
      } else {
        const novoId = await db.suplementos.add(payload);
        mapaSupExistentes.set(chave, { ...payload, id: novoId });
        resumo.supAdicionados++;
      }
    }
  }

  return resumo;
}