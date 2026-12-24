// Shared data: every screen reads and writes here, so nothing is lost on going home
import React, { createContext, useContext, useState } from 'react';
import { STORE_PERSON, SUPPLIER, ITEMS, HISTORY, TICKETS, makeJob, JOBS, DISPATCHES, LEADS, clock, today, newId, TICKET_NEXT, STAGES } from './data';

export const DataContext = createContext(null);
export const useData = () => useContext(DataContext);

export function DataProvider({ children }) {
  const [items, setItems] = useState(ITEMS);
  const [history, setHistory] = useState(HISTORY);
  const [po, setPo] = useState({ no: 1042, arrived: false });
  const [visits, setVisits] = useState([]);
  const [dayStart, setDayStart] = useState(null);
  const [tickets, setTickets] = useState(TICKETS);
  const [jobs, setJobs] = useState(JOBS);
  const [dispatches, setDispatches] = useState(DISPATCHES);
  const [leads, setLeads] = useState(LEADS);
  const [orders, setOrders] = useState([]);

  const patch = (setter) => (id, change) =>
    setter((list) => list.map((x) => (x.id === id ? { ...x, ...change } : x)));

  const addHistory = (rows) =>
    setHistory((h) => {
      const next = { ...h };
      rows.forEach(({ binNo, ...row }) => { next[binNo] = [...(next[binNo] || []), row]; });
      return next;
    });

  // ---- Store ----
  const nextBin = (binNo) => {
    let n = 2;
    while (items.some((i) => i.binNo === binNo + '-' + n)) n += 1;
    return binNo + '-' + n;
  };

  // lines: [{ id, good, newBin }]
  const receive = (lines) => {
    let list = items;
    const rows = [];
    lines.filter((l) => l.good > 0).forEach((l) => {
      const base = list.find((i) => i.id === l.id);
      if (l.newBin) {
        list = [...list, { ...base, id: newId('i'), binNo: l.newBin, stock: l.good, cap: Math.max(base.cap, l.good) }];
      } else {
        list = list.map((i) => (i.id === l.id ? { ...i, stock: i.stock + l.good } : i));
      }
      rows.push({ binNo: l.newBin || base.binNo, type: 'in', date: today(), qty: l.good, supplier: SUPPLIER });
    });
    setItems(list);
    addHistory(rows);
    setPo({ no: po.no + 1, arrived: false }); // this PO is closed, the next one is expected
  };

  const issueStock = (binNo, qty) => {
    const it = items.find((i) => i.binNo === binNo);
    if (!it || qty < 1 || qty > it.stock) return false; // stock can never go below zero
    setItems(items.map((i) => (i.binNo === binNo ? { ...i, stock: i.stock - qty } : i)));
    addHistory([{ binNo, type: 'out', date: today(), qty, issuedBy: STORE_PERSON }]);
    return true;
  };

  // ---- Visitors ----
  const addVisit = (v) => {
    const id = newId('v');
    setVisits((list) => [{ ...v, id, status: 'ringing', place: null, time: clock() }, ...list]);
    return id;
  };

  // ---- Tickets ----
  const advanceTicket = (ticket) => {
    const status = TICKET_NEXT[ticket.status];
    patch(setTickets)(ticket.id, { status, times: { ...ticket.times, [status]: clock() } });
    return status;
  };

  // ---- Planning ----
  const machineBusy = (machine) => jobs.some((j) => j.machine === machine && j.status === 'running');

  const startJob = (job) => {
    if (!machineBusy(job.machine)) patch(setJobs)(job.id, { status: 'running', wip: null });
  };

  // A high priority job arrives: the job running on that machine goes on hold in a WIP bin
  const addUrgent = () => {
    const urgent = makeJob(newId('j'), 'Apex Fabricators', 'Valve Body', 50, { priority: 'high', status: 'running' });
    setJobs([
      urgent,
      ...jobs.map((j) => (j.machine === urgent.machine && j.status === 'running' ? { ...j, status: 'hold', wip: 'WIP-07' } : j)),
    ]);
  };

  // A finished job goes to dispatch
  const finishJob = (job) => {
    patch(setJobs)(job.id, { status: 'done', done: 100 });
    setDispatches((list) => [
      ...list,
      { id: newId('d'), customer: job.customer, product: job.product, qty: job.qty, step: 0, damage: false },
    ]);
  };

  // ---- CRM ----
  // Returns true when the lead is won. A won lead becomes a sales order and a production job.
  const advanceLead = (lead) => {
    if (lead.stage + 1 < STAGES.length - 1) {
      patch(setLeads)(lead.id, { stage: lead.stage + 1 });
      return false;
    }
    setLeads(leads.filter((x) => x.id !== lead.id));
    setOrders([...orders, lead]);
    setJobs((list) => [...list, makeJob(newId('j'), lead.company, lead.product, lead.qty)]);
    return true;
  };

  const resetAll = () => {
    setItems(ITEMS); setHistory(HISTORY); setPo({ no: 1042, arrived: false }); setVisits([]);
    setDayStart(null); setTickets(TICKETS); setJobs(JOBS); setDispatches(DISPATCHES);
    setLeads(LEADS); setOrders([]);
  };

  const value = {
    items, history, nextBin, receive, issueStock,
    po, gateDone: () => setPo({ ...po, arrived: true }),
    visits, addVisit, patchVisit: patch(setVisits),
    dayStart, startDay: () => setDayStart(clock()), tickets, advanceTicket,
    jobs, machineBusy, startJob, addUrgent, finishJob,
    dispatches, patchDispatch: patch(setDispatches),
    leads, orders, advanceLead, resetAll,
  };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
