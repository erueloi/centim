import {
  DocumentData,
  Firestore,
  QueryDocumentSnapshot,
} from "firebase-admin/firestore";
import { HttpsError } from "firebase-functions/v2/https";

import { bankConnectionsCollection } from "./config.js";

export interface UserBankConnections {
  groupId: string;
  docs: QueryDocumentSnapshot<DocumentData>[];
}

/**
 * Grup actiu del propietari de les connexions. El `currentGroupId` el pot
 * escriure el mateix usuari, així que cal verificar que n'és membre de debò.
 */
export async function currentBankGroupId(
  db: Firestore,
  uid: string
): Promise<string> {
  const profile = await db.doc(`users/${uid}`).get();
  const groupId = profile.get("currentGroupId") as string | undefined;
  if (!groupId) {
    throw new HttpsError(
      "failed-precondition",
      "No hi ha cap grup actiu per associar-hi la connexió bancària."
    );
  }
  const group = await db.doc(`groups/${groupId}`).get();
  const memberIds = (group.get("memberIds") as string[] | undefined) ?? [];
  if (!memberIds.includes(uid)) {
    throw new HttpsError(
      "permission-denied",
      "No ets membre del grup actiu."
    );
  }
  return groupId;
}

/** Connexions de l'usuari al seu grup actiu. */
export async function listBankConnectionDocs(
  db: Firestore,
  uid: string
): Promise<UserBankConnections> {
  const groupId = await currentBankGroupId(db, uid);
  const snapshot = await db
    .collection(bankConnectionsCollection(uid))
    .where("groupId", "==", groupId)
    .get();
  return { groupId, docs: snapshot.docs };
}

export function assertValidConnectionId(connectionId: string): void {
  if (!/^[a-z0-9][a-z0-9-]{0,99}$/.test(connectionId)) {
    throw new HttpsError("invalid-argument", "connectionId no vàlid.");
  }
}

/** Exigeix que una connexió concreta pertanyi al grup actiu de l'usuari. */
export async function requireBankConnectionDoc(
  db: Firestore,
  uid: string,
  connectionId: string
): Promise<QueryDocumentSnapshot<DocumentData>> {
  assertValidConnectionId(connectionId);
  const { docs } = await listBankConnectionDocs(db, uid);
  const doc = docs.find((candidate) => candidate.id === connectionId);
  if (!doc) {
    throw new HttpsError("not-found", "Connexió bancària no trobada.");
  }
  return doc;
}
