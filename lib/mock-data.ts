export interface Cliente {
  id: string
  nome: string
  email: string
  telefone: string
  empresa: string
  status: "prospeccao" | "atendimento" | "proposta" | "venda" | "pos-venda"
  valor_potencial?: number
  data_criacao: string
  ultima_interacao?: string
}

export interface Proposta {
  id: string
  cliente_id: string
  cliente_nome: string
  titulo: string
  valor: number
  status: "rascunho" | "enviada" | "aceita" | "recusada"
  data_criacao: string
  data_validade: string
  descricao: string
}

export interface Venda {
  id: string
  cliente_id: string
  cliente_nome: string
  proposta_id: string
  valor: number
  status: "em_andamento" | "concluida" | "cancelada"
  data_venda: string
  data_conclusao?: string
}

export interface Atendimento {
  id: string
  cliente_id: string
  cliente_nome: string
  tipo: "ligacao" | "reuniao" | "email" | "whatsapp"
  assunto: string
  descricao: string
  data_agendamento: string
  status: "agendado" | "realizado" | "cancelado"
}

export interface PosVenda {
  id: string
  venda_id: string
  cliente_nome: string
  tipo: "suporte" | "feedback" | "upsell" | "renovacao"
  descricao: string
  status: "aberto" | "em_andamento" | "resolvido"
  data_criacao: string
}

// Mock data
export const mockClientes: Cliente[] = [
  {
    id: "1",
    nome: "João Silva",
    email: "joao@empresa.com",
    telefone: "(11) 98765-4321",
    empresa: "Tech Solutions",
    status: "proposta",
    valor_potencial: 15000,
    data_criacao: "2024-01-15",
    ultima_interacao: "2024-01-20",
  },
  {
    id: "2",
    nome: "Maria Santos",
    email: "maria@startup.com",
    telefone: "(11) 91234-5678",
    empresa: "Startup Inovadora",
    status: "venda",
    valor_potencial: 8500,
    data_criacao: "2024-01-10",
    ultima_interacao: "2024-01-18",
  },
  {
    id: "3",
    nome: "Pedro Costa",
    email: "pedro@comercio.com",
    telefone: "(11) 99876-5432",
    empresa: "Comércio Digital",
    status: "atendimento",
    valor_potencial: 12000,
    data_criacao: "2024-01-18",
    ultima_interacao: "2024-01-19",
  },
  {
    id: "4",
    nome: "Ana Oliveira",
    email: "ana@tech.com",
    telefone: "(11) 97654-3210",
    empresa: "Tech Innovations",
    status: "prospeccao",
    valor_potencial: 20000,
    data_criacao: "2024-01-22",
  },
  {
    id: "5",
    nome: "Carlos Mendes",
    email: "carlos@solutions.com",
    telefone: "(11) 96543-2109",
    empresa: "Business Solutions",
    status: "prospeccao",
    valor_potencial: 18000,
    data_criacao: "2024-01-23",
  },
]

export const mockPropostas: Proposta[] = [
  {
    id: "1",
    cliente_id: "1",
    cliente_nome: "João Silva",
    titulo: "Implementação de Sistema CRM",
    valor: 15000,
    status: "enviada",
    data_criacao: "2024-01-20",
    data_validade: "2024-02-20",
    descricao: "Proposta para implementação completa do sistema CRM",
  },
]

export const mockVendas: Venda[] = [
  {
    id: "1",
    cliente_id: "2",
    cliente_nome: "Maria Santos",
    proposta_id: "2",
    valor: 8500,
    status: "concluida",
    data_venda: "2024-01-18",
    data_conclusao: "2024-01-18",
  },
]

export const mockAtendimentos: Atendimento[] = [
  {
    id: "1",
    cliente_id: "3",
    cliente_nome: "Pedro Costa",
    tipo: "reuniao",
    assunto: "Apresentação de Produto",
    descricao: "Reunião para apresentar as funcionalidades do sistema",
    data_agendamento: "2024-01-25T14:00:00",
    status: "agendado",
  },
  {
    id: "2",
    cliente_id: "4",
    cliente_nome: "Ana Oliveira",
    tipo: "ligacao",
    assunto: "Follow-up Inicial",
    descricao: "Primeira ligação para entender as necessidades do cliente",
    data_agendamento: "2024-01-26T10:00:00",
    status: "agendado",
  },
]

export const mockPosVenda: PosVenda[] = [
  {
    id: "1",
    venda_id: "1",
    cliente_nome: "Maria Santos",
    tipo: "suporte",
    descricao: "Dúvida sobre configuração do sistema",
    status: "resolvido",
    data_criacao: "2024-01-19",
  },
]
