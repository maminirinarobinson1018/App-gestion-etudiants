/** @format */
import type { Request, Response } from "express";
import type { Classes } from "../Services/classes.service.js";
import { AjouterClasse, AfficherClasse } from "../Services/classes.service.js";

interface Classe {
  nom_classe: string;
  ecolage_par_mois: number;
}

const afficherClasses = async (): Promise<Classes[]> => {
  try {
    const resultat = await AfficherClasse();

    return resultat;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const ajouterClasses = async (req: Request, res: Response) => {
  try {
    const { nom_classe, ecolage_par_mois }: Classe = req.body;
    const resultat = await AjouterClasse(nom_classe, ecolage_par_mois);

    return res
      .status(201)
      .json({ message: "Classe ajoutée avec succès", id: resultat.insertId });
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de l'ajout de la classe",
    });
  }
};
export { afficherClasses, ajouterClasses };
