/* Lift – Konto und Cloud-Sicherung über Firebase (Login mit E-Mail + Passwort, Daten in Firestore).
   Wird nur geladen, wenn in cloud-config.js eine Firebase-Konfiguration steht.
   Ablage: users/{uid}            → { meta: JSON (Pläne, Einstellungen, Notizen, Körpergewicht …), at }
           users/{uid}/sessions/{id} → { data: JSON des Trainings, u, deleted, srv (Serverzeit) } */
const V = '13.3.0';
const base = `https://www.gstatic.com/firebasejs/${V}/`;

async function start(cfg) {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')
  ]);
  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const api = {
    kind: 'firebase',
    user: null,
    onChange: null,
    signIn: (e, p) => A.signInWithEmailAndPassword(auth, e, p),
    signUp: (e, p) => A.createUserWithEmailAndPassword(auth, e, p),
    reset: (e) => A.sendPasswordResetEmail(auth, e),
    signOut: () => A.signOut(auth),
    async pull(since) {
      const uid = api.user.uid;
      const m = await F.getDocFromServer(F.doc(db, 'users', uid));
      const col = F.collection(db, 'users', uid, 'sessions');
      const q = since ? F.query(col, F.where('srv', '>', F.Timestamp.fromMillis(since))) : col;
      const snap = await F.getDocsFromServer(q);
      let now = since || 0;
      const sessions = snap.docs.map((d) => {
        const x = d.data(), t = x.srv ? x.srv.toMillis() : 0;
        if (t > now) now = t;
        return x.deleted ? { id: d.id, u: x.u || 0, deleted: true } : Object.assign(JSON.parse(x.data), { u: x.u || 0 });
      });
      const md = m.exists() ? m.data() : null;
      return { meta: md && md.meta ? { data: JSON.parse(md.meta), at: md.at || 0 } : null, sessions, now };
    },
    async push(meta, sessions) {
      const uid = api.user.uid;
      const writes = sessions.map((s) => [F.doc(db, 'users', uid, 'sessions', s.id),
        s.deleted ? { u: s.u, deleted: true, srv: F.serverTimestamp() } : { data: JSON.stringify(s), u: s.u || 0, deleted: false, srv: F.serverTimestamp() }]);
      if (meta) writes.push([F.doc(db, 'users', uid), { meta: JSON.stringify(meta.data), at: meta.at }]);
      for (let i = 0; i < writes.length; i += 400) {
        const b = F.writeBatch(db);
        writes.slice(i, i + 400).forEach(([ref, data]) => b.set(ref, data));
        await b.commit();
      }
    }
  };
  A.onAuthStateChanged(auth, (u) => { api.user = u ? { uid: u.uid, email: u.email } : null; if (api.onChange) api.onChange(); });
  return api;
}

if (window.LIFT_FIREBASE && window.LIFT_FIREBASE.apiKey) {
  start(window.LIFT_FIREBASE)
    .then((api) => { window.LiftCloud = api; if (window.liftCloudReady) window.liftCloudReady(); })
    .catch(() => { window.LiftCloudError = 'Die Cloud konnte nicht geladen werden (offline?).'; if (window.liftCloudReady) window.liftCloudReady(); });
}
