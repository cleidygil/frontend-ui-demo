type DemoRequestOptions = RequestInit & {
  params?: Record<string, string | number | boolean>;
};

interface DemoBranch {
  id: string;
  company_id: string;
  name: string;
  code: string;
  email: string;
  description: string;
  is_primary: boolean;
}

interface DemoBank {
  [key: string]: unknown;
  id: string;
  name: string;
  acronym: string;
  code: string;
  associated: boolean;
  available: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: null;
}

interface DemoBankAccount {
  id: string;
  company_id: string;
  bank_id: string;
  number: string;
  mobile?: string;
  is_active: boolean;
  is_main: boolean;
  bank?: { id: string; name: string };
}

interface DemoCompany {
  id: string;
  name: string;
  identification: string;
  email: string;
  phone: string;
  mobile: string;
  fiscal_address: string;
  company_bank_accounts: DemoBankAccount[];
  branches: DemoBranch[];
}

interface DemoPaymentMethod {
  [key: string]: unknown;
  id: string;
  company_id: string;
  bank_id?: string;
  payment_method_id?: string;
  mobile?: string;
  account_number?: string;
  email?: string;
  is_main?: boolean;
  is_active?: boolean;
}

interface DemoData {
  banks: Record<string, unknown>[];
  companies: DemoCompany[];
  branches: DemoBranch[];
  bankAccounts: DemoBankAccount[];
  paymentMethods: DemoPaymentMethod[];
  services: Record<string, unknown>[];
  serviceConfigurations: Record<string, unknown>[];
  transactions: Record<string, unknown>[];
  payments: Record<string, unknown>[];
  users: Record<string, unknown>[];
  devices: Record<string, unknown>[];
  manufacturers: Record<string, unknown>[];
  deviceModels: Record<string, unknown>[];
  inventories: Record<string, unknown>[];
}

const demoBanks: DemoBank[] = [
  {
    id: "demo-bank-001",
    name: "Banco Demo Central",
    acronym: "BDC",
    code: "DEMO-001",
    associated: true,
    available: true,
    created_at: "2025-01-01T00:00:00.000Z",
    updated_at: "2025-01-01T00:00:00.000Z",
    deleted_at: null,
  },
  {
    id: "demo-bank-002",
    name: "Banco Demo del Norte",
    acronym: "BDN",
    code: "DEMO-002",
    associated: true,
    available: true,
    created_at: "2025-01-01T00:00:00.000Z",
    updated_at: "2025-01-01T00:00:00.000Z",
    deleted_at: null,
  },
  {
    id: "demo-bank-003",
    name: "Banco Demo Metropolitano",
    acronym: "BDM",
    code: "DEMO-003",
    associated: true,
    available: true,
    created_at: "2025-01-01T00:00:00.000Z",
    updated_at: "2025-01-01T00:00:00.000Z",
    deleted_at: null,
  },
  {
    id: "demo-bank-004",
    name: "Cartera Demo",
    acronym: "CD",
    code: "DEMO-004",
    associated: true,
    available: true,
    created_at: "2025-01-01T00:00:00.000Z",
    updated_at: "2025-01-01T00:00:00.000Z",
    deleted_at: null,
  },
];

const demoCompanies = [
  {
    id: "demo-company-1",
    name: "Comercial La Estrella",
    identification: "J-40123456-7",
    email: "contacto@laestrella.demo",
    phone: "0212-555-0101",
    mobile: "0414-555-0101",
    fiscal_address: "Av. Principal, Caracas",
    company_bank_accounts: [],
    branches: [
      {
        id: "demo-branch-1",
        name: "Sucursal Principal",
        code: "EST-001",
        email: "principal@laestrella.demo",
        description: "Sucursal principal de Comercial La Estrella",
        company_id: "demo-company-1",
        is_primary: true,
      },
    ],
  },
  {
    id: "demo-company-2",
    name: "Servicios del Centro",
    identification: "J-40234567-8",
    email: "info@servicioscentro.demo",
    phone: "0241-555-0202",
    mobile: "0412-555-0202",
    fiscal_address: "Centro Comercial Centro, Valencia",
    company_bank_accounts: [],
    branches: [
      {
        id: "demo-branch-2",
        name: "Oficina Valencia",
        code: "SC-VAL-01",
        email: "valencia@servicioscentro.demo",
        description: "Oficina de atención en Valencia",
        company_id: "demo-company-2",
        is_primary: true,
      },
    ],
  },
  {
    id: "demo-company-3",
    name: "Inversiones Horizonte",
    identification: "J-40345678-9",
    email: "administracion@horizonte.demo",
    phone: "0261-555-0303",
    mobile: "0416-555-0303",
    fiscal_address: "Av. Bella Vista, Maracaibo",
    company_bank_accounts: [],
    branches: [
      {
        id: "demo-branch-3",
        name: "Sede Maracaibo",
        code: "IH-MAR-01",
        email: "maracaibo@horizonte.demo",
        description: "Sede principal de Inversiones Horizonte",
        company_id: "demo-company-3",
        is_primary: true,
      },
    ],
  },
];

const demoPaymentMethodNames: Record<string, string> = {
  "0197562d-61cf-72c2-914f-4ba953da00e7": "Pago móvil",
  "0197562d-fed7-723e-81e1-b124966e750f": "Transferencia",
  "160bdbcd-a056-4e40-874d-7462359d6922": "Zelle",
};

const demoServices = [
  {
    id: "demo-service-1",
    name: "Pago móvil",
    description: "Pago móvil de demostración",
  },
  {
    id: "demo-service-2",
    name: "Débito inmediato",
    description: "Débito inmediato de demostración",
  },
  {
    id: "demo-service-3",
    name: "Transferencia",
    description: "Transferencia de demostración",
  },
];

const demoUsers: Record<string, unknown>[] = [
  {
    id: "demo-admin",
    name: "Administrador Demo",
    email: "demo@laestrella.demo",
    phone: "0414-555-0101",
    company_id: "demo-company-1",
    roles: ["super-admin"],
    is_admin: true,
    is_active: true,
  },
  {
    id: "demo-company-1",
    name: "Compania  de Prueba",
    email: "operador@laestrella.demo",
    phone: "0414-555-0102",
    company_id: "demo-company-1",
    roles: ["admin-company"],
    is_admin: true,
    is_active: true,
  },
  {
    id: "demo-user-2",
    name: "Usuario de Prueba",
    email: "user@laestrella.demo",
    phone: "0414-555-0102",
    company_id: "demo-company-1",
    roles: ["admin-company", "operator"],
    is_admin: false,
    is_active: true,
  },
];

const demoManufacturers: Record<string, unknown>[] = [
  { id: "demo-manufacturer-1", name: "Fabricante Demo Uno" },
  { id: "demo-manufacturer-2", name: "Fabricante Demo Dos" },
];

const demoDeviceModels: Record<string, unknown>[] = [
  {
    id: "demo-model-1",
    manufacturer_id: "demo-manufacturer-1",
    name: "Terminal Demo A1",
    description: "Modelo de terminal para demostración",
    part_number: "DEMO-A1",
  },
  {
    id: "demo-model-2",
    manufacturer_id: "demo-manufacturer-2",
    name: "Terminal Demo B2",
    description: "Modelo de terminal para demostración",
    part_number: "DEMO-B2",
  },
];

const demoDevices: Record<string, unknown>[] = [
  {
    id: "demo-device-1",
    model_id: "demo-model-1",
    mac_address: "00:00:5E:00:53:01",
    serial_number: "DEMO-SERIAL-0001",
    enabled: true,
  },
  {
    id: "demo-device-2",
    model_id: "demo-model-2",
    mac_address: "00:00:5E:00:53:02",
    serial_number: "DEMO-SERIAL-0002",
    enabled: true,
  },
];

const demoInventories: Record<string, unknown>[] = [
  {
    id: "demo-inventory-1",
    device_id: "demo-device-1",
    model_id: "demo-model-1",
    serial: "DEMO-SERIAL-INV-001",
    mac_address: "00:00:5E:00:53:11",
    price: 250,
    manufacturer: "Fabricante Demo Uno",
    company_id: "demo-company-1",
    branch_id: "demo-branch-1",
    bank_id: "demo-bank-001",
    status: "Inactivo",
    notes: "Equipo ficticio para demostración",
  },
];

const createInitialDemoData = (): DemoData => {
  const bankAccounts = demoCompanies.map(
    (company, index): DemoBankAccount => ({
      id: `demo-account-${index + 1}`,
      company_id: company.id,
      bank_id: demoBanks[index % demoBanks.length].id,
      number: `0000000000000000000${index + 1}`,
      mobile: `0414-555-01${String(index + 1).padStart(2, "0")}`,
      is_active: true,
      is_main: true,
      bank: {
        id: demoBanks[index % demoBanks.length].id,
        name: demoBanks[index % demoBanks.length].name,
      },
    }),
  );
  const companies = (demoCompanies as DemoCompany[]).map((company, index) => ({
    ...company,
    company_bank_accounts: [bankAccounts[index]],
  }));

  return {
    banks: demoBanks,
    companies,
    branches: companies.flatMap((company) => company.branches),
    bankAccounts,
    paymentMethods: [],
    services: demoServices,
    serviceConfigurations: [],
    transactions: demoTransactions,
    payments: demoTransactions.map((transaction, index) => ({
      company: transaction.company_name,
      company_id: transaction.company_id,
      bank_origin: "Banco Demo Central",
      bank_destiny: "Banco Demo del Norte",
      account_number: `000000000000000000${index + 1}`,
      reference: transaction.internal_reference,
      payment_method: transaction.service_name,
      date: transaction.initiated_at,
      status: transaction.status,
      amount: String(transaction.amount),
    })),
    users: demoUsers,
    devices: demoDevices,
    manufacturers: demoManufacturers,
    deviceModels: demoDeviceModels,
    inventories: demoInventories,
  };
};

const getRecentDates = () =>
  Array.from({ length: 16 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (15 - index));
    return date.toISOString().slice(0, 10);
  });

const dates = getRecentDates();

const companyStats = demoCompanies.map((company, companyIndex) => {
  const dailyStats = dates.map((date, dateIndex) => {
    const quantity = ((dateIndex + companyIndex * 2) % 7) + 2;
    const total = quantity * (1250 + companyIndex * 350 + dateIndex * 25);
    return { date, quantity, total, amount: total };
  });

  return {
    company_id: company.id,
    company_name: company.name,
    quantity: dailyStats.reduce((sum, item) => sum + item.quantity, 0),
    total: dailyStats.reduce((sum, item) => sum + item.total, 0),
    dates: dailyStats,
    data: dailyStats,
    service_name: "Débito inmediato",
  };
});

const snpStats = demoCompanies.map((company, companyIndex) => {
  const dailyStats = dates.map((date, dateIndex) => {
    const quantity = ((dateIndex + companyIndex) % 4) + 1;
    const amount = quantity * (850 + companyIndex * 200 + dateIndex * 15);
    return { date, quantity, amount, total: amount };
  });

  return {
    company_id: company.id,
    company_name: company.name,
    total_quantity: dailyStats.reduce((sum, item) => sum + item.quantity, 0),
    total_amount: dailyStats.reduce((sum, item) => sum + item.amount, 0),
    dates: dailyStats,
  };
});

const demoTransactions = Array.from({ length: 18 }, (_, index) => {
  const companyIndex = index % demoCompanies.length;
  const date = new Date();
  date.setDate(date.getDate() - (index % 15));

  return {
    id: `DEMO-${String(index + 1).padStart(4, "0")}`,
    company_id: demoCompanies[companyIndex].id,
    company_name: demoCompanies[companyIndex].name,
    amount: 950 + index * 275,
    currency: "VES",
    description: `Pago de prueba ${index + 1}`,
    internal_reference: `REF-DEMO-${1000 + index}`,
    external_reference: `EXT-DEMO-${2000 + index}`,
    status: Math.floor(index / demoCompanies.length) === 5
      ? "pending"
      : "successful",
    service_name: index % 3 === 0 ? "Pago móvil" : "Débito inmediato",
    bank_name: [
      "Banco Demo Central",
      "Banco Demo del Norte",
      "Banco Demo Metropolitano",
    ][index % 3],
    initiated_at: date.toISOString(),
  };
});

const demoTransactionStatuses = new Map(
  demoTransactions.map((transaction) => [transaction.id, transaction.status]),
);

const DEMO_STORAGE_KEY = "demo-data";
let demoIdSequence = 0;
let memoryData = createInitialDemoData();

const isDemoData = (value: unknown): value is DemoData => {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<DemoData>;
  return (
    Array.isArray(data.banks) &&
    Array.isArray(data.companies) &&
    Array.isArray(data.branches) &&
    Array.isArray(data.bankAccounts) &&
    Array.isArray(data.paymentMethods) &&
    Array.isArray(data.services) &&
    Array.isArray(data.serviceConfigurations) &&
    Array.isArray(data.transactions)
  );
};

const readDemoData = (): DemoData => {
  if (typeof window === "undefined") return memoryData;

  const stored = window.localStorage.getItem(DEMO_STORAGE_KEY);
  if (stored === null) {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(memoryData));
    return memoryData;
  }

  const parsed: unknown = JSON.parse(stored);
  if (!isDemoData(parsed)) {
    throw new Error(
      "Los datos locales de demostración tienen un formato inválido.",
    );
  }

  let hasUpdatedTransactionStatuses = false;
  const transactions = parsed.transactions.map((transaction) => {
    const status = demoTransactionStatuses.get(String(transaction.id));
    if (status === undefined || transaction.status === status) return transaction;

    hasUpdatedTransactionStatuses = true;
    return { ...transaction, status };
  });
  const data = hasUpdatedTransactionStatuses
    ? { ...parsed, transactions }
    : parsed;

  if (hasUpdatedTransactionStatuses) {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(data));
  }
  memoryData = data;
  return data;
};

const writeDemoData = (data: DemoData) => {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(data));
  }
  memoryData = data;
};

const parseBody = (options: DemoRequestOptions): Record<string, unknown> => {
  if (typeof options.body !== "string") return {};
  const parsed: unknown = JSON.parse(options.body);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("El cuerpo de la solicitud demo debe ser un objeto JSON.");
  }
  return parsed as Record<string, unknown>;
};

const createDemoId = (kind: string) =>
  `demo-${kind}-${Date.now()}-${++demoIdSequence}`;

const demoResources = [
  { path: "/api/banks", key: "banks", kind: "bank", listMode: "nested" },
  {
    path: "/api/services",
    key: "services",
    kind: "service",
    listMode: "nested",
  },
  { path: "/api/users", key: "users", kind: "user", listMode: "nested" },
  {
    path: "/api/devices/manufacturers",
    key: "manufacturers",
    kind: "manufacturer",
    listMode: "nested",
  },
  {
    path: "/api/devices/device-models",
    key: "deviceModels",
    kind: "model",
    listMode: "nested",
  },
  { path: "/api/devices", key: "devices", kind: "device", listMode: "flat" },
  {
    path: "/api/warehouse/inventories",
    key: "inventories",
    kind: "inventory",
    listMode: "nested",
  },
] as const;

const filterDemoRows = (
  rows: Record<string, unknown>[],
  url: URL,
): Record<string, unknown>[] => {
  let filtered = rows;
  const search = url.searchParams.get("search")?.toLowerCase();
  if (search) {
    filtered = filtered.filter((row) =>
      JSON.stringify(row).toLowerCase().includes(search),
    );
  }

  const ignoredFilters = new Set([
    "page",
    "per_page",
    "limit",
    "page_size",
    "search",
  ]);
  url.searchParams.forEach((value, key) => {
    if (ignoredFilters.has(key)) return;
    filtered = filtered.filter((row) =>
      row[key] === undefined || row[key] === null
        ? true
        : String(row[key]).toLowerCase() === value.toLowerCase(),
    );
  });
  return filtered;
};

const getPage = (rows: Record<string, unknown>[], url: URL) => {
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1) || 1);
  const perPage = Math.max(
    1,
    Number(
      url.searchParams.get("per_page") ??
        url.searchParams.get("page_size") ??
        url.searchParams.get("limit") ??
        rows.length ??
        1,
    ) || 1,
  );
  const lastPage = Math.max(1, Math.ceil(rows.length / perPage));
  return {
    page,
    perPage,
    lastPage,
    rows: rows.slice((page - 1) * perPage, page * perPage),
  };
};

const handleDemoResource = (
  url: URL,
  method: string,
  payload: Record<string, unknown>,
  data: DemoData,
): unknown | undefined => {
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  for (const resource of demoResources) {
    const isCollection = pathname === resource.path;
    const isList = pathname === `${resource.path}/list`;
    const suffix = pathname.startsWith(`${resource.path}/`)
      ? pathname.slice(resource.path.length + 1)
      : "";
    if (!isCollection && !isList && !suffix) continue;

    const rows = data[resource.key];
    if (isCollection || isList) {
      if (method === "GET") {
        const filtered = filterDemoRows(rows, url);
        const page = getPage(filtered, url);
        const pageData =
          isList || resource.listMode === "flat"
            ? page.rows
            : {
                data: page.rows,
                total: filtered.length,
                count: filtered.length,
                current_page: page.page,
                last_page: page.lastPage,
                per_page: page.perPage,
              };
        return { status: 200, data: pageData };
      }

      if (method === "POST") {
        const record = {
          ...payload,
          id:
            typeof payload.id === "string" || typeof payload.id === "number"
              ? String(payload.id)
              : createDemoId(resource.kind),
        };
        data[resource.key] = [...rows, record];
        if (resource.key === "banks") {
          writeDemoData(data);
          return { status: 201, success: true, data: record };
        }
        writeDemoData(data);
        return { status: 201, data: record };
      }
      continue;
    }

    const [rawId, action] = suffix.split("/");
    const id = decodeURIComponent(rawId);
    if (
      resource.key === "services" &&
      action === "prices" &&
      method === "POST"
    ) {
      const service = rows.find((row) => row.id === id);
      if (!service) throw new Error(`No se encontró el servicio ${id}.`);
      const prices = Array.isArray(service.prices) ? service.prices : [];
      const updatedService = { ...service, prices: [...prices, payload] };
      data.services = rows.map((row) => (row.id === id ? updatedService : row));
      writeDemoData(data);
      return { status: 201, data: updatedService };
    }

    const record = rows.find((row) => row.id === id);
    if (!record) throw new Error(`No se encontró el registro demo ${id}.`);
    if (method === "GET") return { status: 200, data: record };
    if (method === "PUT") {
      const updatedRecord = { ...record, ...payload };
      data[resource.key] = rows.map((row) =>
        row.id === id ? updatedRecord : row,
      );
      writeDemoData(data);
      return { status: 200, data: updatedRecord };
    }
    if (method === "DELETE") {
      data[resource.key] = rows.filter((row) => row.id !== id);
      writeDemoData(data);
      return { status: 200, data: record };
    }
  }
};

const normalizeIdentification = (value: string) =>
  value.replace(/[^a-z0-9]/gi, "").toUpperCase();

const getDateRange = (url: URL) => ({
  start: url.searchParams.get("start_date"),
  end: url.searchParams.get("end_date"),
});

const isInDateRange = (
  date: string,
  start: string | null,
  end: string | null,
) => (!start || date >= start) && (!end || date <= end);

export async function requestDemoApi<T = unknown>(
  endpoint: string,
  options: DemoRequestOptions = {},
): Promise<T> {
  const url = new URL(endpoint, "http://demo.local");
  Object.entries(options.params ?? {}).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });
  const method = (options.method ?? "GET").toUpperCase();
  const data = readDemoData();
  const payload = parseBody(options);

  if (
    method === "GET" &&
    ["/api/banks", "/api/banks/", "/api/banks/list"].includes(url.pathname)
  ) {
    const response = {
      success: true,
      status: 200,
      message: "Bancos de demostración",
      data: {
        current_page: 1,
        data: data.banks,
        first_page_url: "/api/banks/?page=1",
        from: 1,
        last_page: 1,
        last_page_url: "/api/banks/?page=1",
        links: [
          { label: "Anterior", active: false },
          { label: "1", active: true },
          { label: "Siguiente", active: false },
        ],
        next_page_url: "",
        path: "/api/banks/",
        per_page: data.banks.length,
        prev_page_url: null,
        to: data.banks.length,
        total: data.banks.length,
      },
    };
    return response as T;
  }

  if (method === "GET" && url.pathname === "/api/orchestrator/companies/list") {
    const identification = url.searchParams.get("identification");
    const companies = data.companies.filter(
      (company) =>
        !identification ||
        normalizeIdentification(company.identification) ===
          normalizeIdentification(identification),
    );
    return { data: companies } as T;
  }

  const companyMatch = url.pathname.match(/^\/api\/companies\/([^/]+)$/);
  const isReservedCompanyRoute =
    companyMatch &&
    ["bank-accounts", "company-payment-methods"].includes(companyMatch[1]);
  if (method === "GET" && companyMatch && !isReservedCompanyRoute) {
    const company = data.companies.find((item) => item.id === companyMatch[1]);
    if (!company) {
      throw new Error(`No se encontró la compañía con ID ${companyMatch[1]}.`);
    }
    return { data: company } as T;
  }

  if (method === "PUT" && companyMatch) {
    const company = data.companies.find((item) => item.id === companyMatch[1]);
    if (!company)
      throw new Error(`No se encontró la compañía con ID ${companyMatch[1]}.`);
    const updatedCompany = { ...company, ...payload };
    data.companies = data.companies.map((item) =>
      item.id === companyMatch[1] ? (updatedCompany as DemoCompany) : item,
    );
    writeDemoData(data);
    return { data: updatedCompany } as T;
  }

  const orchestratorCompanyMatch = url.pathname.match(
    /^\/api\/orchestrator\/companies\/([^/]+)$/,
  );
  if (method === "GET" && orchestratorCompanyMatch) {
    const company = data.companies.find(
      (item) => item.id === orchestratorCompanyMatch[1],
    );
    if (!company) {
      throw new Error(
        `No se encontró la compañía con ID ${orchestratorCompanyMatch[1]}.`,
      );
    }
    return company as T;
  }

  const companyBranchesMatch = url.pathname.match(
    /^\/api\/companies\/([^/]+)\/branches$/,
  );
  if (method === "GET" && companyBranchesMatch) {
    const branches = data.branches.filter(
      (branch) => branch.company_id === companyBranchesMatch[1],
    );
    return { data: branches } as T;
  }

  const branchMatch = url.pathname.match(
    /^\/api\/companies\/branches\/([^/]+)$/,
  );
  if (branchMatch && method === "POST") {
    const company = data.companies.find((item) => item.id === branchMatch[1]);
    if (!company)
      throw new Error(`No se encontró la compañía con ID ${branchMatch[1]}.`);
    return { data: company } as T;
  }
  if (branchMatch && (method === "PUT" || method === "DELETE")) {
    const branch = data.branches.find((item) => item.id === branchMatch[1]);
    if (!branch)
      throw new Error(`No se encontró la sucursal ${branchMatch[1]}.`);
    if (method === "DELETE") {
      data.branches = data.branches.filter(
        (item) => item.id !== branchMatch[1],
      );
      data.companies = data.companies.map((company) => ({
        ...company,
        branches: company.branches.filter((item) => item.id !== branchMatch[1]),
      }));
      writeDemoData(data);
      return { status: 200, data: branch } as T;
    }
    const updatedBranch = { ...branch, ...payload } as DemoBranch;
    data.branches = data.branches.map((item) =>
      item.id === branchMatch[1] ? updatedBranch : item,
    );
    data.companies = data.companies.map((company) => ({
      ...company,
      branches: company.branches.map((item) =>
        item.id === branchMatch[1] ? updatedBranch : item,
      ),
    }));
    writeDemoData(data);
    return { status: 200, data: updatedBranch } as T;
  }

  if (method === "POST" && url.pathname === "/api/companies") {
    const company: DemoCompany = {
      id: createDemoId("company"),
      name: String(payload.name ?? ""),
      identification: String(payload.identification ?? ""),
      email: String(payload.email ?? ""),
      phone: String(payload.phone ?? ""),
      mobile: String(payload.mobile ?? ""),
      fiscal_address: String(payload.fiscal_address ?? ""),
      company_bank_accounts: [],
      branches: [],
    };
    data.companies = [...data.companies, company];
    writeDemoData(data);
    return { data: company } as T;
  }

  if (method === "POST" && url.pathname === "/api/companies/branches") {
    const branch: DemoBranch = {
      id: createDemoId("branch"),
      company_id: String(payload.company_id ?? ""),
      name: String(payload.name ?? ""),
      code: String(payload.code ?? ""),
      email: String(payload.email ?? ""),
      description: String(payload.description ?? ""),
      is_primary: true,
    };
    data.branches = [...data.branches, branch];
    data.companies = data.companies.map((company) =>
      company.id === branch.company_id
        ? { ...company, branches: [...company.branches, branch] }
        : company,
    );
    writeDemoData(data);
    return { data: branch } as T;
  }

  if (
    method === "GET" &&
    ["/api/companies/bank-accounts", "/api/bank-accounts"].includes(
      url.pathname,
    )
  ) {
    const companyId = url.searchParams.get("company_id");
    const accounts = data.bankAccounts.filter(
      (account) => !companyId || account.company_id === companyId,
    );
    return { data: { data: accounts } } as T;
  }

  if (method === "POST" && url.pathname === "/api/companies/bank-accounts") {
    const bank = data.banks.find(
      (item) => item.id === String(payload.bank_id ?? ""),
    );
    const account: DemoBankAccount = {
      id: createDemoId("account"),
      company_id: String(payload.company_id ?? ""),
      bank_id: String(payload.bank_id ?? ""),
      number: String(payload.number ?? ""),
      mobile: typeof payload.mobile === "string" ? payload.mobile : undefined,
      is_active: payload.is_active !== false,
      is_main: payload.is_main === true,
      bank: bank ? { id: String(bank.id), name: String(bank.name) } : undefined,
    };
    data.bankAccounts = [...data.bankAccounts, account];
    data.companies = data.companies.map((company) =>
      company.id === account.company_id
        ? {
            ...company,
            company_bank_accounts: [...company.company_bank_accounts, account],
          }
        : company,
    );
    writeDemoData(data);
    return { data: account } as T;
  }

  if (method === "GET" && url.pathname === "/api/branches") {
    const companyId = url.searchParams.get("company_id");
    const branches = data.branches.filter(
      (branch) => !companyId || branch.company_id === companyId,
    );
    return { data: { data: branches } } as T;
  }

  if (
    method === "GET" &&
    ["/api/services", "/api/services/", "/api/services/list"].includes(
      url.pathname,
    )
  ) {
    const isList = url.pathname === "/api/services/list";
    return {
      status: 200,
      data: isList
        ? data.services
        : { data: data.services, count: data.services.length },
    } as T;
  }

  if (
    method === "GET" &&
    url.pathname === "/api/services/service-configurations"
  ) {
    const companyId = url.searchParams.get("company_id");
    const configurations = data.serviceConfigurations.filter(
      (configuration) => !companyId || configuration.company_id === companyId,
    );
    return { data: { data: configurations } } as T;
  }

  if (
    method === "POST" &&
    url.pathname === "/api/services/service-configurations"
  ) {
    const requestedServices = Array.isArray(payload.services)
      ? payload.services.filter(
          (item): item is string => typeof item === "string",
        )
      : [];
    const configurations = requestedServices.length
      ? requestedServices.map((serviceId) => ({
          id: createDemoId("service-config"),
          branch_id: payload.branch_id,
          service_id: serviceId,
        }))
      : [{ id: createDemoId("service-config"), ...payload }];
    data.serviceConfigurations = [
      ...data.serviceConfigurations,
      ...configurations,
    ];
    writeDemoData(data);
    return { status: 201, data: configurations[0] } as T;
  }

  if (
    method === "GET" &&
    url.pathname === "/api/orchestrator/services/service-configurations"
  ) {
    const branchId = url.searchParams.get("branch_id");
    const services = data.serviceConfigurations
      .filter(
        (configuration) => !branchId || configuration.branch_id === branchId,
      )
      .map((configuration) => ({
        ...configuration,
        service: data.services.find(
          (service) => service.id === configuration.service_id,
        ),
      }));
    return { data: { data: services, pagination: null } } as T;
  }

  if (url.pathname === "/api/companies/company-payment-methods") {
    const companyId = url.searchParams.get("company_id");
    if (method === "GET") {
      const methods = data.paymentMethods.filter(
        (paymentMethod) => !companyId || paymentMethod.company_id === companyId,
      ).map((paymentMethod) => {
        const methodId = String(paymentMethod.payment_method_id ?? "");
        const accountId = `demo-account-${paymentMethod.id}`;
        const accountNumber = String(
          paymentMethod.account_number ??
            paymentMethod.mobile ??
            paymentMethod.email ??
            "",
        );

        return {
          ...paymentMethod,
          company_bank_account_id: accountId,
          is_active: paymentMethod.is_active ?? true,
          payment_method: {
            id: methodId,
            name: demoPaymentMethodNames[methodId] ?? "Método de pago",
          },
          company_bank_account: {
            id: accountId,
            company_id: paymentMethod.company_id,
            bank_id: paymentMethod.bank_id ?? "",
            number: accountNumber,
            mobile: paymentMethod.mobile,
            email: paymentMethod.email,
          },
        };
      });
      return { data: { data: methods } } as T;
    }
    if (method === "POST") {
      const paymentMethod: DemoPaymentMethod = {
        ...payload,
        id: createDemoId("payment-method"),
        company_id: String(payload.company_id ?? ""),
      };
      data.paymentMethods = [...data.paymentMethods, paymentMethod];
      writeDemoData(data);
      return { data: paymentMethod } as T;
    }
  }

  const paymentMethodMatch = url.pathname.match(
    /^\/api\/companies\/company-payment-methods\/([^/]+)$/,
  );
  if (paymentMethodMatch && (method === "PUT" || method === "DELETE")) {
    const paymentMethod = data.paymentMethods.find(
      (item) => item.id === paymentMethodMatch[1],
    );
    if (!paymentMethod) {
      throw new Error(
        `No se encontró el método de pago ${paymentMethodMatch[1]}.`,
      );
    }
    if (method === "DELETE") {
      data.paymentMethods = data.paymentMethods.filter(
        (item) => item.id !== paymentMethodMatch[1],
      );
      writeDemoData(data);
      return undefined as T;
    }
    const updatedPaymentMethod = { ...paymentMethod, ...payload };
    data.paymentMethods = data.paymentMethods.map((item) =>
      item.id === paymentMethodMatch[1] ? updatedPaymentMethod : item,
    );
    writeDemoData(data);
    return { data: updatedPaymentMethod } as T;
  }

  if (
    method === "GET" &&
    url.pathname === "/api/orchestrator/transactions/stats/by-company"
  ) {
    const { start, end } = getDateRange(url);
    const companyId = url.searchParams.get("company_id");
    const result = companyStats
      .filter((item) => !companyId || item.company_id === companyId)
      .map((item) => {
        const filteredDates = item.dates.filter((entry) =>
          isInDateRange(entry.date, start, end),
        );
        return {
          ...item,
          dates: filteredDates,
          data: filteredDates,
          quantity: filteredDates.reduce(
            (sum, entry) => sum + entry.quantity,
            0,
          ),
          total: filteredDates.reduce((sum, entry) => sum + entry.total, 0),
        };
      });
    return { data: result } as T;
  }

  const companyStatsMatch = url.pathname.match(
    /^\/api\/orchestrator\/transactions\/stats\/by-company\/([^/]+)$/,
  );
  if (method === "GET" && companyStatsMatch) {
    const { start, end } = getDateRange(url);
    const result = companyStats
      .filter((item) => item.company_id === companyStatsMatch[1])
      .map((item) => {
        const filteredDates = item.dates.filter((entry) =>
          isInDateRange(entry.date, start, end),
        );
        return {
          ...item,
          dates: filteredDates,
          data: filteredDates,
          quantity: filteredDates.reduce(
            (sum, entry) => sum + entry.quantity,
            0,
          ),
          total: filteredDates.reduce((sum, entry) => sum + entry.total, 0),
        };
      });
    return { data: result } as T;
  }

  if (
    method === "GET" &&
    url.pathname === "/api/orchestrator/snp/payments/stats"
  ) {
    const { start, end } = getDateRange(url);
    const dni = url.searchParams.get("dni");
    const company = data.companies.find((item) => item.identification === dni);
    const result = snpStats
      .filter((item) => !company || item.company_id === company.id)
      .map((item) => {
        const filteredDates = item.dates.filter((entry) =>
          isInDateRange(entry.date, start, end),
        );
        return {
          ...item,
          dates: filteredDates,
          total_quantity: filteredDates.reduce(
            (sum, entry) => sum + entry.quantity,
            0,
          ),
          total_amount: filteredDates.reduce(
            (sum, entry) => sum + entry.amount,
            0,
          ),
        };
      });
    return { data: result } as T;
  }

  if (method === "GET" && url.pathname === "/api/orchestrator/snp/payments") {
    let payments = data.payments;
    const dni = url.searchParams.get("dni");
    if (dni) {
      const company = data.companies.find(
        (item) =>
          normalizeIdentification(item.identification) ===
          normalizeIdentification(dni),
      );
      payments = payments.filter(
        (payment) =>
          payment.company_id === company?.id ||
          normalizeIdentification(String(payment.company ?? "")) ===
            normalizeIdentification(dni),
      );
    }
    const startDate = url.searchParams.get("start_date");
    const endDate = url.searchParams.get("end_date");
    const reference = url.searchParams.get("reference")?.toLowerCase();
    const paymentMethod = url.searchParams.get("payment_method")?.toLowerCase();
    const status = url.searchParams.get("status");
    payments = payments.filter((payment) => {
      const paymentDate = String(payment.date ?? "").slice(0, 10);
      return (
        (!startDate || paymentDate >= startDate) &&
        (!endDate || paymentDate <= endDate) &&
        (!reference ||
          String(payment.reference ?? "")
            .toLowerCase()
            .includes(reference)) &&
        (!paymentMethod ||
          String(payment.payment_method ?? "").toLowerCase() ===
            paymentMethod) &&
        (!status || String(payment.status ?? "") === status)
      );
    });
    const page = getPage(payments, url);
    return {
      current_page: page.page,
      data: page.rows,
      last_page: page.lastPage,
      per_page: page.perPage,
      total: payments.length,
    } as T;
  }

  if (method === "GET" && url.pathname === "/api/orchestrator/transactions") {
    const transactions = filterDemoRows(data.transactions, url);
    const page = getPage(transactions, url);
    return { data: page.rows, total: transactions.length } as T;
  }

  const companyTransactionsMatch = url.pathname.match(
    /^\/api\/orchestrator\/transactions\/company\/([^/]+)$/,
  );
  if (method === "GET" && companyTransactionsMatch) {
    const companyTransactions = data.transactions.filter(
      (item) => item.company_id === companyTransactionsMatch[1],
    );
    const filteredTransactions = filterDemoRows(companyTransactions, url);
    const page = getPage(filteredTransactions, url);
    return {
      data: page.rows,
      total: filteredTransactions.length,
      current_page: page.page,
      per_page: page.perPage,
    } as T;
  }

  const resourceResult = handleDemoResource(url, method, payload, data);
  if (resourceResult !== undefined) return resourceResult as T;

  throw new Error(
    `El endpoint ${method} ${url.pathname} todavía no está disponible en el modo demo.`,
  );
}
