import axios from "axios";
import { 
mockListAnnexes, 
mockCreateAnnex, 
mockEditAnnex, 
mockDeleteAnnex,
mockGetAccountsChart, 
mockGetAnnexDetails 
} from "@/mocks/annexesMocks"; 


const COMPANY_ID = "febd840a-c482-4fd0-b666-14ae656755d2";
const FISCAL_YEAR = 2025;

function unwrapResponse(res: any) {
  const r = res?.data?.response;
  
  return r?.data ?? r ?? res?.data ?? null;
}

export async function listAnnexes(page = 1, amount = 10, search = "") {

return await mockListAnnexes(page, amount, search);
}


export async function createAnnex(code: string, name: string) {

return await mockCreateAnnex(code, name);
}


export async function editAnnex(id: string, code: string, name: string) {

return await mockEditAnnex(id, code, name);
}


export async function deleteAnnex(id: string) {

return await mockDeleteAnnex(id);
}

export async function getAnnex(id: string) {

return await mockGetAnnexDetails(id);
}

export async function setAccounts(annexId: string, accounts: any[]) {

return { success: true, message: "Cuentas del anexo actualizadas (Mock)" };
}


export async function getAccountsChart() {

  return await mockGetAccountsChart();
}

type ReportParams = {
  annexId: string;
  startDate: string;
  endDate: string;
  initialAccountCode?: string;
  finalAccountCode?: string;
  thirdPartyId?: string;
};


export function getGroupedPdfUrl(params: ReportParams) {
  const search = new URLSearchParams({
    companyId: COMPANY_ID,
    fiscalYear: String(FISCAL_YEAR),
    annexId: params.annexId,
    startDate: params.startDate,
    endDate: params.endDate,
  });

  if (params.initialAccountCode) {
    search.append("startCode", params.initialAccountCode);
  }
  if (params.finalAccountCode) {
    search.append("endCode", params.finalAccountCode);
  }
  if (params.thirdPartyId) {
    search.append("thirdPartyId", params.thirdPartyId);
  }

  const BASE_URL_MOCK = "https://mock-reports.com"; 

  return `${BASE_URL_MOCK}/api/v1/accounting/reports/annexes/grouped/pdf?${search.toString()}`;
}

export function getGroupedExcelUrl(params: ReportParams) {
  const BASE_URL_MOCK = "https://mock-reports.com";

  const search = new URLSearchParams({
    companyId: COMPANY_ID,
    fiscalYear: String(FISCAL_YEAR),
    annexId: params.annexId,
    startDate: params.startDate,
    endDate: params.endDate,
  });

  if (params.initialAccountCode) {
    search.append("startCode", params.initialAccountCode);
  }
  if (params.finalAccountCode) {
    search.append("endCode", params.finalAccountCode);
  }
  if (params.thirdPartyId) {
    search.append("thirdPartyId", params.thirdPartyId);
  }

  return `${BASE_URL_MOCK}/api/v1/accounting/reports/annexes/grouped/excel?${search.toString()}`;
}