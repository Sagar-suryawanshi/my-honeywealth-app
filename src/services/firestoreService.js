//this file work like a serviceHelper to interact with firestore database
import { db } from "../firebase";
import { collection, addDoc, doc, updateDoc, getDocs, getDoc } from "firebase/firestore";

const clientsCol = collection(db, "clients");

export const addClient = async (data) => {
  const docRef = await addDoc(clientsCol, data);
  return docRef.id;
};

export const updateClient = async (id, data) => {
  const d = doc(db, "clients", id);
  await updateDoc(d, data);
};

export const getAllClients = async () => {
  const snap = await getDocs(clientsCol);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getClient = async (id) => {
  const d = doc(db, "clients", id);
  const snap = await getDoc(d);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};
