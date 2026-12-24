// Roles, menu and demo data. The demo data comes from the backend in the real app.
import { C } from './theme';

export const ROLES = [
  { key: 'admin', icon: '👑', color: C.blue },
  { key: 'gate', icon: '🚪', color: C.green },
  { key: 'store', icon: '📦', color: C.yellow },
  { key: 'head', icon: '📞', color: C.red },
  { key: 'engineer', icon: '🛠️', color: C.blue },
];

export const MENU = {
  admin: ['issue', 'inward', 'visitor', 'tickets', 'machines', 'planning', 'dispatch', 'projects', 'crm'],
  gate: ['gate', 'visitor'],
  store: ['inward', 'issue', 'dispatch'],
  head: ['visitor'],
  engineer: ['tickets', 'machines'],
};

export const SCREENS = {
  gate: { icon: '🚚', color: C.green },
  inward: { icon: '📥', color: C.yellow },
  issue: { icon: '📤', color: C.blue },
  visitor: { icon: '🧑‍💼', color: C.green },
  tickets: { icon: '🎫', color: C.red },
  machines: { icon: '⚙️', color: C.blue },
  planning: { icon: '📅', color: C.yellow },
  dispatch: { icon: '🚛', color: C.green },
  projects: { icon: '📊', color: C.blue },
  crm: { icon: '💬', color: C.red },
};

export const STORE_PERSON = 'Ramesh';
export const ENGINEER = 'Vikas';
export const SUPPLIER = 'Shree Tools';

export const ITEMS = [
  { id: 'i1', name: 'Drill Bit 8mm', hsn: '8207', unit: 'pcs', binNo: 'A-01', stock: 42, cap: 50, min: 20, photo: '🔩' },
  { id: 'i2', name: 'Hex Bolt M10', hsn: '7318', unit: 'pcs', binNo: 'A-02', stock: 12, cap: 200, min: 40, photo: '🔩' },
  { id: 'i3', name: 'Lathe Insert', hsn: '8209', unit: 'pcs', binNo: 'B-01', stock: 80, cap: 100, min: 30, photo: '⚙️' },
];

export const HISTORY = {
  'A-01': [
    { type: 'in', date: '20 Dec', qty: 50, supplier: 'Shree Tools' },
    { type: 'out', date: '22 Dec', qty: 8, issuedBy: 'Ramesh' },
  ],
  'A-02': [
    { type: 'in', date: '15 Dec', qty: 100, supplier: 'Mehta Fasteners' },
    { type: 'out', date: '21 Dec', qty: 88, issuedBy: 'Ramesh' },
  ],
  'B-01': [{ type: 'in', date: '18 Dec', qty: 80, supplier: 'Shree Tools' }],
};

export const PO_LINES = [
  { id: 'i1', invoiceQty: 20 },
  { id: 'i2', invoiceQty: 60 },
];

export const VISITOR_TYPES = [
  { key: 'job', icon: '💼' },
  { key: 'sales', icon: '📣' },
  { key: 'customer', icon: '🤝' },
  { key: 'govt', icon: '🏛️' },
];

export const DEPTS = [
  { key: 'marketing', icon: '📈', label: 'Marketing', head: 'Rohit Sharma' },
  { key: 'hr', icon: '👥', label: 'HR', head: 'Neha Verma' },
  { key: 'accounts', icon: '🧮', label: 'Accounts', head: 'Amit Gupta' },
  { key: 'production', icon: '🏭', label: 'Production', head: 'Suresh Kumar' },
];

export const PLACES = ['First floor lounge', 'Ground floor reception', 'Second floor cabin'];

// Round robin assignment happens on the backend in the real app
export const TICKETS = [
  { id: 't1', customer: 'Apex Fabricators', machine: 'CNC Lathe 2', issue: '🔊', engineer: 'Vikas', status: 'new', times: {} },
  { id: 't2', customer: 'Shakti Industries', machine: 'Drill Press 5', issue: '🔥', engineer: 'Vikas', status: 'new', times: {} },
  { id: 't3', customer: 'Om Engineering', machine: 'Milling 1', issue: '💧', engineer: 'Anil', status: 'new', times: {} },
];

export const MACHINES = [
  {
    id: 'm1', name: 'CNC Lathe 2', icon: '⚙️', supplier: 'Precision Machines Ltd', bought: 'Mar 2023', due: '15 Jan',
    history: [
      { date: 'Oct 2026', problem: 'Spindle noise', part: 'Bearing X12' },
      { date: 'Jul 2026', problem: 'Spindle noise', part: 'Bearing X12' },
      { date: 'Apr 2026', problem: 'Spindle noise', part: 'Bearing X12' },
    ],
  },
  {
    id: 'm2', name: 'Drill Press 5', icon: '🔩', supplier: 'Mehta Engineering', bought: 'Aug 2022', due: '02 Feb',
    history: [{ date: 'Sep 2026', problem: 'Belt slip', part: 'Belt B45' }],
  },
  {
    id: 'm3', name: 'Milling 1', icon: '🛠️', supplier: 'Shree Machine Tools', bought: 'Jan 2024', due: '20 Mar',
    history: [],
  },
];

// How each product is made. Used when a won lead becomes a production job.
export const PRODUCTS = {
  'Gear Shaft': { machine: 'CNC Lathe 2', route: ['Lathe', 'Mill', 'Grind'], hours: 8 },
  'Flange Plate': { machine: 'Milling 1', route: ['Mill', 'Drill'], hours: 5 },
  'Valve Body': { machine: 'CNC Lathe 2', route: ['Lathe', 'Grind'], hours: 4 },
};

export const makeJob = (id, customer, product, qty, extra) => ({
  id, customer, product, qty, ...PRODUCTS[product],
  priority: 'medium', status: 'queued', done: 0, wip: null, ...extra,
});

// status: running | hold | queued | done
export const JOBS = [
  makeJob('j1', 'Sunrise Pumps', 'Gear Shaft', 200, { status: 'running', done: 60 }),
  makeJob('j2', 'Kiran Motors', 'Flange Plate', 80),
];

export const DISPATCHES = [
  { id: 'd1', customer: 'Apex Fabricators', product: 'Gear Shaft', qty: 200, step: 0, damage: false },
];

export const LEADS = [
  { id: 'l1', company: 'Apex Fabricators', product: 'Gear Shaft', qty: 200, source: 'email', stage: 0 },
  { id: 'l2', company: 'Shakti Industries', product: 'Flange Plate', qty: 80, source: 'whatsapp', stage: 1 },
  { id: 'l3', company: 'Om Engineering', product: 'Valve Body', qty: 50, source: 'web', stage: 2 },
];

export const PROJECT = {
  name: 'Conveyor Line Setup',
  tasks: [
    { id: 't1', name: 'Design drawings', owner: 'Anil', due: '28 Dec', status: 'done', subs: [] },
    {
      id: 't2', name: 'Fabricate frame', owner: 'Production', due: '05 Jan', status: 'doing',
      subs: [
        { id: 's1', name: 'Cutting', type: 'inhouse', status: 'done' },
        { id: 's2', name: 'Powder coating', type: 'outsourced', provider: 'Colour Coat Works', material: 'sent', expected: '03 Jan', status: 'doing' },
      ],
    },
    { id: 't3', name: 'Assembly', owner: 'Suresh', due: '10 Jan', status: 'todo', subs: [], dependsOn: 't2' },
  ],
};

export const pad = (n) => String(n).padStart(2, '0');
export const clock = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const today = () => { const d = new Date(); return pad(d.getDate()) + ' ' + MONTHS[d.getMonth()]; };

export let idCounter = 100;
export const newId = (prefix) => prefix + ++idCounter;

export const typeOf = (v) => VISITOR_TYPES.find((x) => x.key === v.type);
export const deptOf = (v) => DEPTS.find((x) => x.key === v.dept);

// Ticket status: new -> going -> reached -> done
export const TICKET_NEXT = { new: 'going', going: 'reached', reached: 'done' };

// Lead stages in order
export const STAGES = [
  { key: 'inquiry', icon: '📩', color: C.blue },
  { key: 'quote', icon: '📝', color: C.yellow },
  { key: 'follow', icon: '📞', color: C.yellow },
  { key: 'won', icon: '🏆', color: C.green },
];
