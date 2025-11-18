type Annex = {
  id: string;
  code: string;
  name: string;
  totalAccounts: number;
};

let mockedAnnexes: Annex[] = [
  { id: "1a", code: "001", name: "Anexo de Clientes Nacionales", totalAccounts: 15 },
  { id: "2b", code: "002", name: "Anexo de Proveedores Extranjeros", totalAccounts: 8 },
  { id: "3c", code: "003", name: "Anexo de Inversiones a Corto Plazo", totalAccounts: 5 },
  { id: "4d", code: "004", name: "Anexo de Gastos Operacionales", totalAccounts: 22 },
  { id: "5e", code: "005", name: "Anexo de Activos Fijos Depreciables", totalAccounts: 10 },
  { id: "6f", code: "006", name: "Anexo de Cuentas por Cobrar", totalAccounts: 7 },
  { id: "7g", code: "007", name: "Anexo de Impuestos y Retenciones", totalAccounts: 30 },
  { id: "8h", code: "008", name: "Anexo de Nómina y Salarios", totalAccounts: 12 },

];


const DELAY = 500; 

export function mockListAnnexes(page: number, amount: number, search: string): Promise<Annex[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
        const filtered = mockedAnnexes.filter(a => 
        a.code.toLowerCase().includes(search.toLowerCase()) || 
        a.name.toLowerCase().includes(search.toLowerCase())
      );


      const start = (page - 1) * amount;
      const end = start + amount;
      const paginated = filtered.slice(start, end);


      resolve(paginated);
    }, DELAY);
  });
}

export function mockCreateAnnex(code: string, name: string): Promise<Annex> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newAnnex: Annex = {
        id: (Math.random() * 1000).toFixed(0), 
        code,
        name,
        totalAccounts: 0,
      };
      mockedAnnexes.unshift(newAnnex);
      resolve(newAnnex);
    }, DELAY);
  });
}


export function mockEditAnnex(id: string, code: string, name: string): Promise<Annex | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = mockedAnnexes.findIndex(a => a.id === id);
      if (index !== -1) {
        mockedAnnexes[index] = { ...mockedAnnexes[index], code, name };
        resolve(mockedAnnexes[index]);
      } else {
        resolve(null);
      }
    }, DELAY);
  });
}


export function mockDeleteAnnex(id: string): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const initialLength = mockedAnnexes.length;
      mockedAnnexes = mockedAnnexes.filter(a => a.id !== id);
      resolve(mockedAnnexes.length < initialLength); 
    }, DELAY);
  });
}

export function mockGetAccountsChart(): Promise<any[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: "c1", code: "110505", name: "Caja General" },
                { id: "c2", code: "130505", name: "Clientes Nacionales" },
                { id: "c3", code: "220505", name: "Proveedores Nacionales" },
            ]);
        }, DELAY);
    });
}
export function mockGetAnnexDetails(id: string): Promise<any> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const baseAnnex = mockedAnnexes.find(a => a.id === id);
     
            const mockedLines = [
                { accountCode: "110505", accountName: "Caja General", nature: "D", percentage: 50 },
                { accountCode: "130505", accountName: "Clientes Nacionales", nature: "D", percentage: 50 },
                { accountCode: "220505", accountName: "Proveedores Nacionales", nature: "C", percentage: 0 },
            ];

            if (baseAnnex) {

                resolve({ 
                    ...baseAnnex, 
                    accounts: mockedLines 
                });
            } else {
                resolve({ id, code: "MOCK", name: "Anexo No Encontrado", accounts: [] });
            }
        }, DELAY);
    });
}

