import { collection, getDocs, doc, getDoc, addDoc, query, where } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

const productsCollection = collection(db, "products");

export async function fetchAllProducts() {
  const snap = await getDocs(productsCollection);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function fetchProductsByCategory(categoryId) {
  const q = query(productsCollection, where("category", "==", categoryId));
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function fetchProductById(id) {
  const d = doc(db, "products", id);
  const snap = await getDoc(d);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function createOrder(orderData) {
  const ordersCol = collection(db, "orders");
  const docRef = await addDoc(ordersCol, orderData);
  return docRef.id;
}
