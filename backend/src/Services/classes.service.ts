/** @format */

import db from "../Config/db.js";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

export interface Classes extends RowDataPacket {
  id: number;
  nom_classe: string;
  ecolage_par_mois: number;
}

const AjouterClasse = async (nom_classe: string, ecolage_par_mois: number) => {
  const sql: string =
    "INSERT INTO CLASSES (nom_classe, ecolage_par_mois) VALUES(?,?)";

  const [resultat] = await db.query<ResultSetHeader>(sql, [
    nom_classe,
    ecolage_par_mois,
  ]);

  return resultat;
};

const AfficherClasse = async (): Promise<Classes[]> => {
  const sql: string = "SELECT*FROM CLASSES";

  const [resultat] = await db.query<Classes[]>(sql);

  return resultat;
};
export { AjouterClasse, AfficherClasse };
