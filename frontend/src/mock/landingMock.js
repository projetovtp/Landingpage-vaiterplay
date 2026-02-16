// Mock data for VaiTerPlay landing page

export const mockFormSubmit = (formData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      // Save to localStorage for demo purposes
      const submissions = JSON.parse(localStorage.getItem('vtp_submissions') || '[]');
      const newSubmission = {
        id: Date.now(),
        ...formData,
        timestamp: new Date().toISOString()
      };
      submissions.push(newSubmission);
      localStorage.setItem('vtp_submissions', JSON.stringify(submissions));
      
      resolve({
        success: true,
        message: 'Formulário enviado com sucesso! Entraremos em contato em breve.',
        data: newSubmission
      });
    }, 1000);
  });
};

export const getSubmissions = () => {
  return JSON.parse(localStorage.getItem('vtp_submissions') || '[]');
};

// Mock FAQ data
export const faqData = [
  {
    id: 1,
    question: "Meu cliente precisa baixar aplicativo?",
    answer: "Não. O agendamento acontece pelo WhatsApp."
  },
  {
    id: 2,
    question: "Funciona com mais de uma quadra?",
    answer: "Sim. Você gerencia várias quadras com separação e visão clara da operação."
  },
  {
    id: 3,
    question: "Eu consigo controlar pagamentos?",
    answer: "Sim. Você acompanha status e organização para reduzir pendências."
  },
  {
    id: 4,
    question: "Isso substitui planilhas e caderno?",
    answer: "Sim. O VTP centraliza agenda, clientes e operação em um único sistema."
  },
  {
    id: 5,
    question: "Como eu começo?",
    answer: "É só preencher o formulário ou chamar no WhatsApp para ver uma demonstração."
  }
];
