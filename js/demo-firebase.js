/*
 * BRIMA HC HOME · Adaptador DEMO local
 * Sustituye Firebase Auth y Firestore por almacenamiento del navegador.
 * No realiza peticiones a Firebase ni contiene credenciales de un proyecto real.
 */
const STORAGE_KEY = 'brima_hc_home_demo_local_v1';
const DEFAULT_PASSWORD = 'brima-demo';
const listeners = new Set();
const appRegistry = new Map();
const authRegistry = new Map();
let dbInstance = null;

const isoNow = () => new Date().toISOString();
const makeId = () => (globalThis.crypto?.randomUUID?.() || `demo-${Date.now()}-${Math.random().toString(16).slice(2)}`);
const clone = value => value === undefined ? undefined : JSON.parse(JSON.stringify(value));

const DEMO_USERS = [
  { uid:'demo-admin', email:'admin@demo.brima', password:DEFAULT_PASSWORD, role:'admin', name:'Administración BRIMA · Demo', profession:'Administración', specialty:'', institution:'Clínica BRIMA · DEMO' },
  { uid:'demo-reception', email:'recepcion@demo.brima', password:DEFAULT_PASSWORD, role:'reception', name:'Recepción Demo', profession:'Recepción', specialty:'', institution:'Clínica BRIMA · DEMO' },
  { uid:'demo-nursing', email:'enfermeria@demo.brima', password:DEFAULT_PASSWORD, role:'nursing', name:'Enfermería Demo', profession:'Enfermería', specialty:'', institution:'Clínica BRIMA · DEMO' },
  { uid:'demo-medicina', email:'medicina@demo.brima', password:DEFAULT_PASSWORD, role:'clinician', name:'Dra. Andrea López', profession:'Médica general', specialty:'Medicina', institution:'Clínica BRIMA · DEMO' },
  { uid:'demo-fisio', email:'fisioterapia@demo.brima', password:DEFAULT_PASSWORD, role:'clinician', name:'Lic. Daniel Ruiz', profession:'Fisioterapeuta', specialty:'Fisioterapia', institution:'Clínica BRIMA · DEMO' },
  { uid:'demo-nutri', email:'nutricion@demo.brima', password:DEFAULT_PASSWORD, role:'clinician', name:'Lic. Mariana Torres', profession:'Nutrióloga', specialty:'Nutrición', institution:'Clínica BRIMA · DEMO' },
  { uid:'demo-psico', email:'psicologia@demo.brima', password:DEFAULT_PASSWORD, role:'clinician', name:'Lic. Sofía Herrera', profession:'Psicóloga', specialty:'Psicología', institution:'Clínica BRIMA · DEMO' }
];

function accountUser(record) {
  return record ? { uid:record.uid, email:record.email, displayName:record.name || '', emailVerified:true, isAnonymous:false } : null;
}
function makeSeed() {
  const now = Date.now();
  const iso = offset => new Date(now + offset).toISOString();
  const ownerUid = 'demo-admin';
  const docs = {};
  const put = (collection, id, data) => { (docs[collection] ||= {})[id] = clone(data); };
  for (const account of DEMO_USERS) {
    const profile = {
      full_name:account.name, profession:account.profession, specialty:account.specialty,
      cedula:'DEMO-0000', institution:account.institution, phone:'555 000 0000',
      address:'Domicilio ficticio de demostración', email:account.email
    };
    put('usuarios', account.uid, {
      username:account.email, email:account.email, role:account.role, active:true,
      ownerUid, profile, created_at:iso(-86400000)
    });
    put('profesionales', account.uid, {
      username:account.email, email:account.email, role:account.role, active:true,
      full_name:account.name, specialty:account.specialty, profession:account.profession,
      ownerUid
    });
    if (account.role === 'clinician') {
      put('presencia_profesionales', account.uid, {
        ownerUid, professional_id:account.uid, role:'clinician', active:true,
        demo_available:true, session_id:`demo-presence-${account.uid}`,
        full_name:account.name, specialty:account.specialty, heartbeat_at:iso(0)
      });
    }
  }
  put('configuracion', 'admin_principal', { uid:ownerUid, created_at:iso(-86400000), demo:true });
  put('configuracion', 'clinic_profile', { ownerUid, value:{
    name:'Clínica BRIMA · DEMO', clinic_name:'Clínica BRIMA · DEMO',
    address:'Dirección ficticia para demostración', phone:'555 000 0000',
    email:'contacto@demo.brima', institution:'Clínica BRIMA · DEMO'
  }, updated_at:iso(0) });

  const patientRows = [
    { id:'P-DEMO-001', professional:'demo-medicina', specialty:'Medicina', first:'María Fernanda', last1:'Torres', last2:'García', dob:'1990-04-18', sex:'Femenino', phone:'555 010 1001', reason:'Valoración general de demostración', status:'Consulta', visit:'VIS-DEMO-MED', offset:-7200000 },
    { id:'P-DEMO-002', professional:'demo-fisio', specialty:'Fisioterapia', first:'Carlos Eduardo', last1:'Méndez', last2:'Luna', dob:'1974-09-22', sex:'Masculino', phone:'555 010 1002', reason:'Valoración funcional de demostración', status:'Consulta', visit:'VIS-DEMO-FIS', offset:-5400000 },
    { id:'P-DEMO-003', professional:'demo-nutri', specialty:'Nutrición', first:'Lucía', last1:'Hernández', last2:'Pérez', dob:'1998-02-11', sex:'Femenino', phone:'555 010 1003', reason:'Valoración nutricional de demostración', status:'Consulta', visit:'VIS-DEMO-NUT', offset:-3600000 },
    { id:'P-DEMO-004', professional:'demo-psico', specialty:'Psicología', first:'Jorge Alberto', last1:'Santos', last2:'Vega', dob:'1987-12-03', sex:'Masculino', phone:'555 010 1004', reason:'Primera entrevista de demostración', status:'Consulta', visit:'VIS-DEMO-PSI', offset:-2400000 },
    { id:'P-DEMO-005', professional:'demo-medicina', specialty:'Medicina', first:'Elena', last1:'Ramírez', last2:'Cruz', dob:'1968-06-14', sex:'Femenino', phone:'555 010 1005', reason:'Pendiente de valoración de enfermería', status:'Enfermería', visit:'VIS-DEMO-NUR', offset:-900000 }
  ];
  for (const p of patientRows) {
    const created = iso(p.offset);
    const payload = {
      first_name:p.first, last_name1:p.last1, last_name2:p.last2, dob:p.dob,
      sex:p.sex, phone:p.phone, email:'', address:'Domicilio ficticio · Demo',
      occupation:'Dato de ejemplo', marital:'No especificado', curp:'',
      emergency_contact:'Contacto ficticio', relationship:'Familiar', emergency_phone:'555 000 0000', guardian:'',
      demo_record:true
    };
    const patient = {
      ownerUid, payload, created_at:created, updated_at:created,
      authorized_professional_ids:[p.professional], last_assigned_professional_id:p.professional,
      last_service_specialty:p.specialty, demo_record:true
    };
    put('pacientes', p.id, patient);
    put('pacientes_directorio', p.id, {
      ownerUid, patient_id:p.id, display_name:`${p.first} ${p.last1} ${p.last2}`.trim(),
      assigned_professional_id:p.professional, specialty:p.specialty,
      created_at:created, updated_at:created
    });
    const visit = {
      ownerUid, patient_id:p.id, status:p.status, created_at:created,
      updated_at:created, closed_at:'', service_specialty:p.specialty,
      assigned_professional_id:p.professional, interconsultation_request_id:'', demo_record:true
    };
    put('visitas', p.visit, visit);
    put('sala_resumen', p.visit, {
      ownerUid, visit_id:p.visit, status:p.status, service_specialty:p.specialty,
      assigned_professional_id:p.professional, created_at:created, updated_at:created
    });
    if (p.status === 'Consulta') {
      put('valoraciones_iniciales', p.visit, {
        ownerUid, visit_id:p.visit, patient_id:p.id,
        assigned_professional_id:p.professional, author_id:'demo-nursing',
        payload:{
          weight_kg:p.id==='P-DEMO-002'?78: p.id==='P-DEMO-003'?64:70,
          height_cm:p.id==='P-DEMO-002'?174: p.id==='P-DEMO-003'?162:168,
          temperature_c:36.5, hr:76, rr:17, bp_sys:118, bp_dia:76,
          spo2:98, glucose:null, pain:2, allergies:'Dato ficticio de demostración',
          reason:p.reason, observations:'Valoración de ejemplo; no corresponde a una persona real.', urgent:'',
          bmi:p.id==='P-DEMO-002'?25.76:p.id==='P-DEMO-003'?24.39:24.8,
          measured_at:created, measured_by:'Enfermería Demo'
        }, created_at:created, updated_at:created
      });
    }
  }
  put('consultas', 'NOTE-DEMO-001', {
    ownerUid, patient_id:'P-DEMO-001', visit_id:'VIS-DEMO-MED',
    author_id:'demo-medicina', assigned_professional_id:'demo-medicina',
    specialty:'Medicina', kind:'Primera vez', status:'finalized',
    created_at:iso(-6500000), updated_at:iso(-6400000), finalized_at:iso(-6400000),
    content_hash:'demo-no-es-un-hash-clinico',
    payload:{
      note_type:'Primera vez', specialty:'Medicina', author_username:'medicina@demo.brima',
      professional:{full_name:'Dra. Andrea López',profession:'Médica general',specialty:'Medicina',cedula:'DEMO-0000'},
      patient_snapshot:{first_name:'María Fernanda',last_name1:'Torres',last_name2:'García',dob:'1990-04-18',sex:'Femenino'},
      fields:{motivo:'Registro de ejemplo para mostrar el historial.',peea:'Contenido ficticio de demostración.',exploracion:'Exploración de ejemplo no correspondiente a paciente real.',diagnostico:'Ejemplo demostrativo, sin valor diagnóstico.'},
      field_labels:{motivo:'Motivo de consulta',peea:'PEEA',exploracion:'Exploración física',diagnostico:'Impresión diagnóstica / Diagnóstico'}
    }
  });
  put('inventario', 'STOCK-DEMO-001', { ownerUid, item:'Guantes de exploración · Demo', lot:'LOTE-FICTICIO', expiry:'2030-12-31', quantity:25, unit:'cajas', notes:'Artículo de ejemplo', updated_at:iso(0) });
  put('inventario', 'STOCK-DEMO-002', { ownerUid, item:'Gasas estériles · Demo', lot:'LOTE-FICTICIO-2', expiry:'2030-12-31', quantity:100, unit:'paquetes', notes:'Artículo de ejemplo', updated_at:iso(0) });
  return {
    version:1, authUsers:DEMO_USERS.map(x=>({...x})), activeUserId:null,
    docs, created_at:iso(0), demo:true
  };
}

function readState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const value = JSON.parse(raw);
      if (value?.version === 1 && value.docs && Array.isArray(value.authUsers)) return value;
    }
  } catch (error) { console.warn('[BRIMA DEMO] No se pudo leer el almacenamiento local; se restaurarán datos iniciales.', error); }
  const initial = makeSeed();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(initial)); } catch (error) { console.error('[BRIMA DEMO] No se pudo preparar localStorage.', error); }
  return initial;
}
let store = readState();
function syncAuthProfiles() {
  for (const account of store.authUsers || []) {
    const profileDoc = store.docs?.usuarios?.[account.uid];
    if (!profileDoc) continue;
    account.email = String(profileDoc.email || profileDoc.username || account.email).toLowerCase();
    account.role = String(profileDoc.role || account.role || 'clinician');
    account.name = String(profileDoc.profile?.full_name || account.name || account.email);
    if (account.role === 'clinician') {
      const existing = store.docs?.presencia_profesionales?.[account.uid];
      if (!existing) {
        (store.docs.presencia_profesionales ||= {})[account.uid] = {
          ownerUid: profileDoc.ownerUid || 'demo-admin', professional_id:account.uid,
          role:'clinician', active:profileDoc.active === true, demo_available:profileDoc.active === true,
          session_id:`demo-presence-${account.uid}`, full_name:account.name,
          specialty:String(profileDoc.profile?.specialty || ''), heartbeat_at:isoNow()
        };
      } else {
        existing.full_name = account.name;
        existing.specialty = String(profileDoc.profile?.specialty || existing.specialty || '');
        if (profileDoc.active === false) { existing.active = false; existing.demo_available = false; }
        else if (existing.demo_available !== false && existing.active !== false) { existing.active = true; existing.demo_available = true; }
      }
    }
  }
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); }
  catch (error) { console.error('[BRIMA DEMO] No se pudo guardar en este navegador.', error); throw new Error('El almacenamiento local no está disponible o está lleno.'); }
}
function notify() {
  for (const listener of [...listeners]) queueMicrotask(() => {
    if (!listeners.has(listener)) return;
    try { listener.next(readTarget(listener.target)); }
    catch (error) { listener.error?.(error); }
  });
}

function readField(object, path) {
  return String(path).split('.').reduce((value, key) => value == null ? undefined : value[key], object);
}
function deepMerge(base, incoming) {
  const result = clone(base || {});
  for (const [key, value] of Object.entries(incoming || {})) {
    if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date) && result[key] && typeof result[key] === 'object' && !Array.isArray(result[key])) {
      result[key] = deepMerge(result[key], value);
    } else result[key] = clone(value);
  }
  return result;
}
function applyUpdate(base, patch) {
  const result = clone(base || {});
  for (const [rawKey, value] of Object.entries(patch || {})) {
    if (rawKey.includes('.')) {
      const keys = rawKey.split('.'); let target = result;
      for (const key of keys.slice(0, -1)) target = target[key] ||= {};
      target[keys.at(-1)] = clone(value);
    } else result[rawKey] = clone(value);
  }
  return result;
}
function docAt(path) { const [collectionName, id] = String(path).split('/'); return store.docs?.[collectionName]?.[id]; }
function allDocs(collectionName) { return Object.entries(store.docs?.[collectionName] || {}).map(([id, data]) => ({ id, data })); }

class DemoDocumentSnapshot {
  constructor(ref, value) { this.ref = ref; this.id = ref.id; this._value = value === undefined ? undefined : clone(value); }
  exists() { return this._value !== undefined; }
  data() { return this._value === undefined ? undefined : clone(this._value); }
}
class DemoQuerySnapshot {
  constructor(rows, collectionRef) {
    this.docs = rows.map(({id,data}) => new DemoDocumentSnapshot({__type:'document',db:collectionRef.db,path:`${collectionRef.path}/${id}`,id},data));
    this.size = this.docs.length; this.empty = this.size === 0;
  }
  forEach(callback) { this.docs.forEach(callback); }
}
function readTarget(target) {
  if (target?.__type === 'document') return new DemoDocumentSnapshot(target, docAt(target.path));
  const collectionRef = target?.__type === 'query' ? target.collection : target;
  if (collectionRef?.__type !== 'collection') throw new Error('Referencia local no reconocida.');
  let rows = allDocs(collectionRef.path);
  if (target?.__type === 'query') {
    for (const clause of target.constraints) {
      const { field, op, value } = clause;
      rows = rows.filter(({data}) => {
        const actual = readField(data, field);
        if (op === '==') return actual === value;
        if (op === 'in') return Array.isArray(value) && value.includes(actual);
        if (op === 'array-contains') return Array.isArray(actual) && actual.includes(value);
        return false;
      });
    }
  }
  return new DemoQuerySnapshot(rows, collectionRef);
}
function readTargetData(target) {
  if (!target?.path) throw new Error('Referencia de documento inválida.');
  return docAt(target.path);
}
function makeDocRef(db, path) {
  const parts = String(path).split('/').filter(Boolean);
  if (parts.length !== 2) throw new Error(`Ruta de documento no válida: ${path}`);
  return { __type:'document', db, path:parts.join('/'), id:parts[1] };
}
function writeSet(docs, ref, data, options={}) {
  const [collectionName, id] = ref.path.split('/');
  docs[collectionName] ||= {};
  docs[collectionName][id] = options.merge ? deepMerge(docs[collectionName][id] || {}, data) : clone(data);
}
function writeUpdate(docs, ref, data) {
  const [collectionName, id] = ref.path.split('/');
  if (!docs[collectionName]?.[id]) throw new Error(`No existe el documento ${ref.path}.`);
  docs[collectionName][id] = applyUpdate(docs[collectionName][id], data);
}
function writeDelete(docs, ref) {
  const [collectionName, id] = ref.path.split('/');
  if (docs[collectionName]) delete docs[collectionName][id];
}

export function initializeApp(options={}, name='[DEFAULT]') {
  if (appRegistry.has(name)) return appRegistry.get(name);
  const app = { name, options:clone(options), automaticDataCollectionEnabled:false };
  appRegistry.set(name, app); return app;
}
export function getApps() { return [...appRegistry.values()]; }
export function getAuth(app=initializeApp()) {
  const key = app?.name || '[DEFAULT]';
  if (authRegistry.has(key)) return authRegistry.get(key);
  const auth = { app, currentUser:null, _listeners:new Set(), _primary:key==='[DEFAULT]' };
  if (auth._primary) auth.currentUser = accountUser(store.authUsers.find(x => x.uid === store.activeUserId));
  authRegistry.set(key, auth); return auth;
}
export function getFirestore(app=initializeApp()) {
  if (!dbInstance) dbInstance = { app, _demoLocal:true };
  return dbInstance;
}
export function onAuthStateChanged(auth, callback) {
  auth._listeners.add(callback);
  queueMicrotask(() => { if (auth._listeners.has(callback)) callback(auth.currentUser || null); });
  return () => auth._listeners.delete(callback);
}
function emitAuth(auth) { for (const callback of [...auth._listeners]) queueMicrotask(() => { if (auth._listeners.has(callback)) callback(auth.currentUser || null); }); }
export async function signInWithEmailAndPassword(auth, email, password) {
  const account = store.authUsers.find(x => x.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!account || account.password !== String(password)) { const error = new Error('auth/invalid-credential'); error.code='auth/invalid-credential'; throw error; }
  auth.currentUser = accountUser(account);
  if (auth._primary) { store.activeUserId=account.uid; persist(); }
  emitAuth(auth); return { user:auth.currentUser };
}
export async function createUserWithEmailAndPassword(auth, email, password) {
  const normalized = String(email).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) { const e=new Error('auth/invalid-email');e.code='auth/invalid-email';throw e; }
  if (String(password).length < 6) { const e=new Error('auth/weak-password');e.code='auth/weak-password';throw e; }
  if (store.authUsers.some(x => x.email.toLowerCase()===normalized)) { const e=new Error('auth/email-already-in-use');e.code='auth/email-already-in-use';throw e; }
  const account = {uid:makeId(),email:normalized,password:String(password),role:'clinician',name:normalized};
  store.authUsers.push(account); persist(); auth.currentUser=accountUser(account);
  if (auth._primary) {store.activeUserId=account.uid;persist();emitAuth(auth);}
  return {user:auth.currentUser};
}
export async function signOut(auth) {
  auth.currentUser=null;
  if (auth._primary) {store.activeUserId=null;persist();}
  emitAuth(auth); return undefined;
}
export async function sendPasswordResetEmail(auth, email) {
  const found=store.authUsers.some(x=>x.email.toLowerCase()===String(email).trim().toLowerCase());
  if (!found) { const e=new Error('auth/user-not-found');e.code='auth/user-not-found';throw e; }
  // La demo no envía correos ni enlaces externos.
  return undefined;
}
export async function deleteUser(user) {
  if (!user?.uid) return;
  store.authUsers=store.authUsers.filter(x=>x.uid!==user.uid);
  if (store.activeUserId===user.uid) store.activeUserId=null;
  persist();
}

export function collection(db, path) { return {__type:'collection',db,path:String(path)}; }
export function doc(first, second, third) {
  if (first?.__type==='collection' && second===undefined) return makeDocRef(first.db,`${first.path}/${makeId()}`);
  if (first?.__type==='document' && second===undefined) return first;
  if (third!==undefined) return makeDocRef(first,`${second}/${third}`);
  if (typeof second==='string' && second.includes('/')) return makeDocRef(first,second);
  throw new Error('Uso de doc() no compatible con la demostración.');
}
export function query(collectionRef, ...constraints) { return {__type:'query',collection:collectionRef,constraints:constraints.filter(Boolean)}; }
export function where(field, op, value) { return {__type:'where',field:String(field),op,value:clone(value)}; }
export async function getDoc(ref) { return new DemoDocumentSnapshot(ref, readTargetData(ref)); }
export async function getDocs(target) { return readTarget(target); }
export async function setDoc(ref, data, options={}) {
  writeSet(store.docs,ref,data,options); syncAuthProfiles(); persist(); notify();
}
export async function updateDoc(ref, data) {
  writeUpdate(store.docs,ref,data); syncAuthProfiles(); persist(); notify();
}
export async function deleteDoc(ref) {
  const [collectionName,id] = ref.path.split('/');
  writeDelete(store.docs,ref);
  if (collectionName === 'usuarios') {
    store.authUsers = store.authUsers.filter(account => account.uid !== id);
    if (store.docs?.presencia_profesionales) delete store.docs.presencia_profesionales[id];
    if (store.activeUserId === id) {
      store.activeUserId = null;
      const primary = authRegistry.get('[DEFAULT]');
      if (primary) { primary.currentUser = null; emitAuth(primary); }
    }
  }
  persist(); notify();
}
export async function addDoc(collectionRef, data) {
  const ref=doc(collectionRef); await setDoc(ref,data); return ref;
}
export function writeBatch() {
  const operations=[];
  const batch={
    set(ref,data,options={}) { operations.push({type:'set',ref,data,options}); return batch; },
    update(ref,data) { operations.push({type:'update',ref,data}); return batch; },
    delete(ref) { operations.push({type:'delete',ref}); return batch; },
    async commit() {
      const next=clone(store.docs);
      for (const operation of operations) {
        if (operation.type==='set') writeSet(next,operation.ref,operation.data,operation.options);
        else if (operation.type==='update') writeUpdate(next,operation.ref,operation.data);
        else writeDelete(next,operation.ref);
      }
      store.docs=next; syncAuthProfiles(); persist(); notify(); return [];
    }
  };
  return batch;
}
export function onSnapshot(target, next, error) {
  const listener={target,next,error}; listeners.add(listener);
  queueMicrotask(() => { if (!listeners.has(listener)) return; try { next(readTarget(target)); } catch (err) { error?.(err); } });
  return () => listeners.delete(listener);
}

export function resetDemoData() {
  store=makeSeed(); persist();
  for (const auth of authRegistry.values()) {
    auth.currentUser=null;
    if (auth._primary) emitAuth(auth);
  }
  notify();
}
export function exportDemoData() {
  const safeAccounts=store.authUsers.map(({uid,email,role,name})=>({uid,email,role,name}));
  return JSON.stringify({app:'BRIMA HC HOME · DEMO',exported_at:isoNow(),notice:'Datos ficticios de demostración. No incluye contraseñas.',accounts:safeAccounts,collections:clone(store.docs)},null,2);
}
export const DEMO_LOGIN_PROFILES = [
  {key:'admin',label:'Administración',email:'admin@demo.brima'},
  {key:'reception',label:'Recepción',email:'recepcion@demo.brima'},
  {key:'nursing',label:'Enfermería',email:'enfermeria@demo.brima'},
  {key:'medicine',label:'Medicina',email:'medicina@demo.brima'},
  {key:'physio',label:'Fisioterapia',email:'fisioterapia@demo.brima'},
  {key:'nutrition',label:'Nutrición',email:'nutricion@demo.brima'},
  {key:'psychology',label:'Psicología',email:'psicologia@demo.brima'}
];
export const DEMO_PASSWORD = DEFAULT_PASSWORD;
